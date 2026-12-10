import { concentration, erfInv, layeringOffset, nullPosition } from './diffusion-model';
import { FILTERS, LAB } from './lab-values';
import { RunEngine, newRun, readingsCsv, runD, stopwatchText } from './run-engine';

const opts = { filterCost: LAB.filterChangeSeconds };

describe('RunEngine', () => {
    it('varies D per run, but never close to the script\'s value', () => {
        const values = Array.from({ length: 400 }, (_, i) => runD(i) / LAB.D_SCRIPT);
        for (const f of values) {
            expect(f).toBeGreaterThanOrEqual(0.70);
            expect(f).toBeLessThanOrEqual(1.30);
            expect(Math.abs(f - 1)).toBeGreaterThanOrEqual(0.15);
        }
        expect(new Set(values.map(f => f.toFixed(4))).size).toBeGreaterThan(300);
    });

    it('starts with cuvette 1 filled, stopwatch 2 not running, and nulled on c₀/16', () => {
        const e = new RunEngine(newRun(1), opts);
        expect(e.stopwatch(1)).toBe(0);
        expect(e.stopwatch(2)).toBeNull();
        expect(e.state.filter).toBe(1 / 16);
        e.advance(90);
        expect(e.stopwatch(1)).toBe(90);
    });

    it('charges lab time for a filter change, also while paused', () => {
        const e = new RunEngine(newRun(1), opts);
        e.setFilter(1 / 32);
        expect(e.state.labTime).toBe(LAB.filterChangeSeconds);
        e.setFilter(1 / 32);                // no change, no cost
        expect(e.state.labTime).toBe(LAB.filterChangeSeconds);
        e.setFilter(0.3);                   // not a filter
        expect(e.state.filter).toBe(1 / 32);
    });

    it('fills cuvette 2 when it is first put in the beam, and keeps both stopwatches running', () => {
        const e = new RunEngine(newRun(1), opts);
        e.advance(1800);
        e.switchCuvette();
        expect(e.state.inBeam).toBe(2);
        expect(e.stopwatch(2)).toBe(0);
        e.advance(600);
        e.switchCuvette();
        e.switchCuvette();
        expect(e.stopwatch(1)).toBe(2400);
        expect(e.stopwatch(2)).toBe(600);
    });

    it('nulls where the dye has the filter\'s concentration, on the cuvette\'s own scale zero', () => {
        const e = new RunEngine(newRun(5, { bandWidth: 0 }), opts);
        e.advance(20 * 60);
        const t0 = layeringOffset(e.state.delta, e.state.D);
        for (const c of FILTERS) {
            e.setFilter(c);
            const h = nullPosition(hh => { e.state.h = hh; return e.needle(); }, e.cuvette.h0 - 4, e.cuvette.h0 + 6);
            expect(concentration(h - e.cuvette.h0, e.profileTime(), e.state.D, t0)).toBeCloseTo(c, 5);
        }
    });

    it('keeps the profile frozen when asked (p4)', () => {
        const e = new RunEngine(newRun(1), { filterCost: 0, frozenAt: 1200 });
        e.advance(500);
        e.setFilter(1 / 2);
        expect(e.state.labTime).toBe(0);
        expect(e.profileTime()).toBe(1200);
    });

    it('records readings with the stopwatch of the cuvette in the beam, on the scale\'s steps', () => {
        const e = new RunEngine(newRun(1), opts);
        e.setHeight(23.4567);
        expect(e.state.h).toBeCloseTo(23.45, 9);
        e.advance(30.4);
        const r = e.record(1)!;
        expect(r).toEqual(expect.objectContaining({ measurement: 1, cuvette: 1, filter: 1 / 16, t: 30, h: e.state.h }));
        e.remove(r.id);
        expect(e.state.readings).toEqual([]);
    });

    it('writes a German CSV, sorted by measurement', () => {
        const e = new RunEngine(newRun(1), opts);
        e.advance(10);
        e.record(2);
        e.record(1);
        const csv = readingsCsv(e.state.readings);
        const lines = csv.replace('﻿', '').trim().split('\r\n');
        expect(lines[0]).toBe('Messung;Küvette;Filter c/c₀;t in s;Höhe in mm');
        expect(lines[1].startsWith('1;1;1/16;10;')).toBe(true);
        expect(lines[1]).toMatch(/;\d+,\d\d$/);
        expect(lines[2].startsWith('2;')).toBe(true);
    });

    it('shows stopwatches as m:ss', () => {
        expect(stopwatchText(null)).toBe('–:–');
        expect(stopwatchText(0)).toBe('0:00');
        expect(stopwatchText(6005.7)).toBe('100:05');
    });
});

describe('the virtual run, analysed as in the protocol', () => {
    // A careful student: every 30 s on the stopwatch, the needle brought to zero on the scale's steps; the interface
    // from the c₀/2 null; D from the slope of x² against t with y = erf⁻¹(1 − 2c/c₀). The number question's tolerance
    // (±12 %) must hold for such an analysis, and the script's value must never pass.
    const analyse = (seed: number) => {
        const e = new RunEngine(newRun(seed), { filterCost: LAB.filterChangeSeconds });
        const find = () => {
            const exact = nullPosition(h => { e.state.h = h; return e.needle(); }, e.cuvette.h0 - 3, e.cuvette.h0 + 6);
            e.setHeight(exact);
        };
        const track = (m: 1 | 2) => {
            for (let i = 0; i < 60; i++) { e.advance(30); find(); e.record(m); }
        };
        track(1);
        e.setFilter(1 / 32);
        e.switchCuvette();
        track(2);
        // the interface of each cuvette, from its c₀/2 null (as measurements (3)/(4) give it)
        const zero = (n: 1 | 2) => {
            if (e.state.inBeam !== n) e.switchCuvette();
            e.setFilter(1 / 2);
            find();
            return e.state.h;
        };
        const z = [zero(1), zero(2)];
        const slope = (m: 1 | 2, c: number) => {
            const pts = e.state.readings.filter(r => r.measurement === m).map(r => [r.t, (r.h - z[r.cuvette - 1]) ** 2]);
            const n = pts.length, sx = pts.reduce((a, p) => a + p[0], 0), sy = pts.reduce((a, p) => a + p[1], 0);
            const sxx = pts.reduce((a, p) => a + p[0] * p[0], 0), sxy = pts.reduce((a, p) => a + p[0] * p[1], 0);
            const k = (n * sxy - sx * sy) / (n * sxx - sx * sx);
            const y = erfInv(1 - 2 * c);
            return k / (4 * y * y);
        };
        const D = (slope(1, 1 / 16) + slope(2, 1 / 32)) / 2;
        return { D, truth: e.state.D };
    };

    it.each([1, 2, 3, 4, 5, 6, 7, 8])('lands within ±12 %% for run %i', seed => {
        const { D, truth } = analyse(seed);
        expect(Math.abs(D / truth - 1)).toBeLessThan(0.12);
    });
});
