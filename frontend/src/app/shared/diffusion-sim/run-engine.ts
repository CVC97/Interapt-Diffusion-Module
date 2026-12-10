// The measurement as the lab does it: two cuvettes, two stopwatches, five grey filters, a height scale and the
// bridge's needle. Pure state and functions (no Angular); VirtualRunService keeps one run per student, and the bridge
// and free embeds use their own engine. design_notes.md, section 4.

import { BandParams, bandIntensity, layeringOffset, needle, quantize, seededRng, transmission } from './diffusion-model';
import { FILTERS, LAB } from './lab-values';

export type CuvetteNo = 1 | 2;
export type MeasurementNo = 1 | 2 | 3 | 4;

export interface Reading {
    id: number;
    measurement: MeasurementNo;
    cuvette: CuvetteNo;
    filter: number;             // c/c₀ of the filter the bridge was nulled on
    t: number;                  // s on that cuvette's stopwatch
    h: number;                  // mm on the height scale
}

export interface CuvetteState {
    started: number | null;     // lab time of the layering (stopwatch start); null = not filled yet
    h0: number;                 // the scale reading at which the band sits at the interface (unknown to the student)
}

export interface RunState {
    version: 1;
    seed: number;
    D: number;                  // the run's diffusion coefficient, mm²/s (never shown)
    delta: number;              // layering disturbance, mm
    bandWidth: number;          // mm
    resolution: number;         // mm, the height control's step
    labTime: number;            // s since the run began; advances only while the page is open and not paused
    cuvettes: [CuvetteState, CuvetteState];
    inBeam: CuvetteNo;
    filter: number;
    h: number;
    readings: Reading[];
    nextId: number;
    /** the student's choice of each cuvette's interface on the scale (Auswerten), mm; null = not given yet */
    zero?: [number | null, number | null];
}

export interface EngineOptions {
    filterCost: number;         // lab seconds a filter change (and the new null) takes
    frozenAt?: number;          // the profile stays at this cuvette time (p4): time doesn't run
}

/**
 * The run's D: the script's value scaled by a factor in [0.70, 0.85] or [1.15, 1.30]. Varied, so no two students'
 * data are the same; never near the script's value, so that quoting 4·10⁻¹⁰ m²/s can't pass the number question
 * (design_notes.md, decision on D3).
 */
export function runD(seed: number): number {
    const u = seededRng(seed ^ 0x5bd1e995)();
    const f = u < 0.5 ? 0.70 + 0.30 * u : 1.15 + 0.30 * (u - 0.5);
    return LAB.D_SCRIPT * f;
}

export function newRun(seed: number, overrides: Partial<RunState> = {}): RunState {
    const rng = seededRng(seed);
    const h0 = () => quantize(18 + 14 * rng(), 0.01);    // where each cuvette's interface sits on the scale
    const c1 = h0(), c2 = h0();
    return {
        version: 1,
        seed,
        D: runD(seed),
        delta: LAB.layeringDelta,
        bandWidth: LAB.bandWidth,
        resolution: LAB.readResolution,
        labTime: 0,
        cuvettes: [{ started: 0, h0: c1 }, { started: null, h0: c2 }],
        inBeam: 1,
        filter: 1 / 16,                                   // the script nulls on c₀/16 first
        h: quantize(c1 + 4, LAB.readResolution),          // the band in clear water, below the dye
        readings: [],
        nextId: 1,
        ...overrides,
    };
}

export class RunEngine {
    constructor(public state: RunState, private options: EngineOptions) {}

    get cuvette(): CuvetteState {
        return this.state.cuvettes[this.state.inBeam - 1];
    }

    /** the stopwatch of cuvette n in s, null before it was filled */
    stopwatch(n: CuvetteNo): number | null {
        const c = this.state.cuvettes[n - 1];
        return c.started === null ? null : this.state.labTime - c.started;
    }

    /** time since layering of the cuvette in the beam: what its profile has had to spread */
    profileTime(): number {
        if (this.options.frozenAt !== undefined) return this.options.frozenAt;
        return this.stopwatch(this.state.inBeam) ?? 0;
    }

    /** where the band sits in the cuvette in the beam, x from the interface into the water */
    bandX(): number {
        return this.state.h - this.cuvette.h0;
    }

    bandParams(): BandParams {
        return { D: this.state.D, t0: layeringOffset(this.state.delta, this.state.D), absorbance: LAB.absorbance, width: this.state.bandWidth };
    }

    /** the needle, −1 … 1; jitter: the lamp's fluctuation, a random number in [−1, 1] */
    needle(jitter = 0): number {
        const I = bandIntensity(this.bandX(), this.profileTime(), this.bandParams()) * (1 + LAB.lampNoise * jitter);
        return needle(I, transmission(this.state.filter, LAB.absorbance), LAB.gamma);
    }

    advance(dt: number) {
        if (this.options.frozenAt === undefined && dt > 0) this.state.labTime += dt;
    }

    /** a filter change costs lab time (the swap and the new null), also while paused */
    setFilter(c: number) {
        if (c === this.state.filter || !FILTERS.includes(c as typeof FILTERS[number])) return;
        this.state.filter = c;
        this.advance(this.options.filterCost);
    }

    setHeight(h: number) {
        this.state.h = Math.round(quantize(h, this.state.resolution) * 1000) / 1000;
    }

    /** sets the cuvette in the beam aside and puts the other one in; the first time, cuvette 2 is filled now */
    switchCuvette() {
        const other: CuvetteNo = this.state.inBeam === 1 ? 2 : 1;
        const c = this.state.cuvettes[other - 1];
        if (c.started === null) c.started = this.state.labTime;
        this.state.inBeam = other;
    }

    record(measurement: MeasurementNo): Reading | null {
        const t = this.stopwatch(this.state.inBeam);
        if (t === null) return null;
        const reading: Reading = {
            id: this.state.nextId++,
            measurement,
            cuvette: this.state.inBeam,
            filter: this.state.filter,
            t: Math.round(t),
            h: this.state.h,
        };
        this.state.readings.push(reading);
        return reading;
    }

    remove(id: number) {
        this.state.readings = this.state.readings.filter(r => r.id !== id);
    }
}

// ── the run's table, for the page, the CSV and the report ─────────────────

export const READING_COLUMNS = ['Messung', 'Küvette', 'Filter c/c₀', 't in s', 'Höhe in mm'];

const num = (v: number, digits: number) => v.toFixed(digits).replace('.', ',');

export function readingRow(r: Reading): string[] {
    return [`(${r.measurement})`, String(r.cuvette), `1/${Math.round(1 / r.filter)}`, String(r.t), num(r.h, 2)];
}

/** German CSV (semicolon, decimal comma), as spreadsheet programs here expect it; with a BOM for the umlauts */
export function readingsCsv(readings: Reading[]): string {
    const rows = [READING_COLUMNS, ...sortedReadings(readings).map(r => [String(r.measurement), ...readingRow(r).slice(1)])];
    return '﻿' + rows.map(row => row.join(';')).join('\r\n') + '\r\n';
}

export function sortedReadings(readings: Reading[]): Reading[] {
    return [...readings].sort((a, b) => a.measurement - b.measurement || a.id - b.id);
}

export function stopwatchText(seconds: number | null): string {
    if (seconds === null) return '–:–';
    const s = Math.max(0, Math.floor(seconds));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
