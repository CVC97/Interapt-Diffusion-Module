import {
    COUNT_INTERVAL, bandIntensity, concentration, concentrationBounded, countCrossings, erf, erfInv, initWalkers, layeringOffset, levelPosition,
    meanSquareDisplacement, needle, nullPosition, quantize, seededRng, stepWalkers, transmission, walkerDensity,
} from './diffusion-model';
import { FILTERS, LAB } from './lab-values';

const D = LAB.D_SCRIPT;
const MIN = 60;

describe('diffusion model', () => {
    it('erf matches reference values', () => {
        const ref: [number, number][] = [[0, 0], [0.1, 0.1124629], [0.5, 0.5204999], [1, 0.8427008], [2, 0.9953223], [3, 0.9999779]];
        for (const [x, v] of ref) {
            expect(erf(x)).toBeCloseTo(v, 6);
            expect(erf(-x)).toBeCloseTo(-v, 6);
        }
    });

    it('erfInv inverts erf (the plan\'s table, section 13)', () => {
        expect(erfInv(0.5)).toBeCloseTo(0.477, 3);
        expect(erfInv(0.75)).toBeCloseTo(0.813, 3);
        expect(erfInv(0.875)).toBeCloseTo(1.085, 3);
        expect(erfInv(0.9375)).toBeCloseTo(1.317, 3);
        for (const y of [-0.9, -0.3, 0.2, 0.99]) expect(erf(erfInv(y))).toBeCloseTo(y, 9);
    });

    it('keeps c₀/2 at the interface at every time', () => {
        for (const t of [1, 5 * MIN, 30 * MIN, 100 * MIN]) expect(concentration(0, t, D)).toBeCloseTo(0.5, 12);
        expect(concentration(-1, 0, D)).toBe(1);
        expect(concentration(1, 0, D)).toBe(0);
    });

    it('is self-similar: every level moves as √t (four times the time, twice the distance)', () => {
        for (const c of FILTERS.slice(1)) {
            const x1 = levelPosition(c, 10 * MIN, D);
            const x4 = levelPosition(c, 40 * MIN, D);
            expect(x4 / x1).toBeCloseTo(2, 9);
            expect(concentration(x1, 10 * MIN, D)).toBeCloseTo(c, 6);
        }
        // the profile at 4t is the profile at t stretched by 2
        for (const x of [-1, 0.3, 0.8, 1.5]) {
            expect(concentration(2 * x, 40 * MIN, D)).toBeCloseTo(concentration(x, 10 * MIN, D), 12);
        }
    });

    it('matches the plan\'s numbers: c₀/16 at 0.75 mm after 5 min and 1.84 mm after 30 min', () => {
        expect(levelPosition(1 / 16, 5 * MIN, D)).toBeCloseTo(0.75, 2);
        expect(levelPosition(1 / 16, 30 * MIN, D)).toBeCloseTo(1.84, 2);
    });

    it('turns the layering disturbance into a time offset: same slope of x² against t, with an intercept', () => {
        const t0 = layeringOffset(0.2, D);
        expect(t0).toBeCloseTo(0.04 / (4 * D), 9);
        const x2 = (t: number) => levelPosition(1 / 8, t, D, t0) ** 2;
        const slope = (x2(40 * MIN) - x2(10 * MIN)) / (30 * MIN);
        const ideal = (levelPosition(1 / 8, 40 * MIN, D) ** 2 - levelPosition(1 / 8, 10 * MIN, D) ** 2) / (30 * MIN);
        expect(slope).toBeCloseTo(ideal, 12);
        expect(x2(0)).toBeGreaterThan(0);
    });

    it('treats the cuvette as an infinite medium: the walls change c by less than 10⁻³ within 100 min', () => {
        for (const t of [10 * MIN, 40 * MIN, 100 * MIN]) {
            for (let x = -5; x <= 5; x += 0.25) {
                const diff = Math.abs(concentrationBounded(x, t, D, LAB.dyeDepth, LAB.waterDepth) - concentration(x, t, D));
                expect(diff).toBeLessThan(1e-3);
            }
        }
        // and the image sum itself is right where the walls do matter (mass is conserved)
        let mass = 0;
        for (let x = -1 + 0.0005; x < 1; x += 0.001) mass += concentrationBounded(x, 250, 1e-3, 1, 1) * 0.001;   // √(4Dt) = 1 mm: the walls matter
        expect(mass).toBeCloseTo(1, 3);
    });

    it('nulls where the concentration equals the filter\'s, whatever γ and R_n are (the null method)', () => {
        const p = { D, t0: 0, absorbance: LAB.absorbance, width: 0 };
        const t = 20 * MIN;
        for (const c of FILTERS) {
            const In = transmission(c, LAB.absorbance);
            const positions = [[0.5, 100], [0.8, 1000], [1.2, 47000]].map(([gamma, Rn]) =>
                nullPosition(x => needle(bandIntensity(x, t, p), In, gamma, Rn), -3, 4));
            for (const x of positions) {
                expect(x).toBeCloseTo(positions[0], 9);
                expect(concentration(x, t, D)).toBeCloseTo(c, 6);
            }
        }
    });

    it('swings positive in darker dye and negative in clearer water', () => {
        const In = transmission(1 / 16, LAB.absorbance);
        expect(needle(transmission(1 / 4, LAB.absorbance), In, LAB.gamma)).toBeGreaterThan(0);
        expect(needle(transmission(0, LAB.absorbance), In, LAB.gamma)).toBeLessThan(0);
    });

    it('averages over the band: tends to the point value as the band narrows', () => {
        const p = { D, t0: 0, absorbance: LAB.absorbance, width: 0 };
        const point = bandIntensity(0.6, 5 * MIN, p);
        const errors = [1, 0.3, 0.1, 0.01].map(width => Math.abs(bandIntensity(0.6, 5 * MIN, { ...p, width }) - point));
        for (let i = 1; i < errors.length; i++) expect(errors[i]).toBeLessThan(errors[i - 1]);
        expect(errors[errors.length - 1]).toBeLessThan(1e-5);
    });

    it('biases early readings with a wide band', () => {
        const ideal = levelPosition(1 / 16, 5 * MIN, D);
        const In = transmission(1 / 16, LAB.absorbance);
        const wide = nullPosition(x => needle(bandIntensity(x, 5 * MIN, { D, t0: 0, absorbance: LAB.absorbance, width: 1.5 }), In, 0.8), -3, 4);
        expect(Math.abs(wide - ideal)).toBeGreaterThan(0.05);
    });

    it('quantizes to the reading resolution', () => {
        expect(quantize(1.234, 0.05)).toBeCloseTo(1.25, 12);
        expect(quantize(1.234, 0)).toBe(1.234);
    });

    describe('random walk', () => {
        const domain = { top: -15, bottom: LAB.waterDepth, width: LAB.cuvetteWidth };

        it('spreads as ⟨Δx²⟩ = 2Dt', () => {
            const rng = seededRng(7);
            const w = initWalkers(4000, { ...domain, top: -1000 }, rng);   // far walls: free diffusion
            const dt = 5;
            for (let t = 0; t < 30 * MIN; t += dt) stepWalkers(w, dt, D, { ...domain, top: -1000, bottom: 1000 }, rng);
            expect(meanSquareDisplacement(w) / (2 * D * 30 * MIN)).toBeCloseTo(1, 1);
        });

        it('fills in the erf profile, within the statistical error', () => {
            const rng = seededRng(11);
            const n = 20000;
            const w = initWalkers(n, domain, rng);
            const reservoir = n / -domain.top;
            const dt = 5;
            let t = 0;
            for (const until of [10 * MIN, 40 * MIN]) {
                for (; t < until; t += dt) stepWalkers(w, dt, D, domain, rng);
                const bins = 12, lo = -3, hi = 3;
                const density = walkerDensity(w, lo, hi, bins, reservoir);
                density.forEach((rho, k) => {
                    const x = lo + ((k + 0.5) * (hi - lo)) / bins;
                    const expected = concentration(x, t, D);
                    const sigma = Math.sqrt(Math.max(expected, 0.01) * reservoir * ((hi - lo) / bins)) / (reservoir * ((hi - lo) / bins));
                    expect(Math.abs(rho - expected)).toBeLessThan(4 * sigma + 0.01);
                });
            }
        });

        // the counter after 10 min (the gate of p2-flow), over 20 runs
        const crossings = (dt: number) => {
            let down = 0, up = 0;
            for (let seed = 1; seed <= 20; seed++) {
                const rng = seededRng(seed);
                const w = initWalkers(3000, domain, rng);
                for (let t = dt; t <= 10 * MIN; t += dt) {
                    stepWalkers(w, dt, D, domain, rng);
                    if (t % COUNT_INTERVAL === 0) countCrossings(w);
                }
                expect(w.crossedDown - w.crossedUp).toBe(w.x.filter(x => x >= 0).length);
                down += w.crossedDown / 20;
                up += w.crossedUp / 20;
            }
            return { down, up };
        };

        it('counts clearly more crossings down than up, though every step is equally likely either way', () => {
            const { down, up } = crossings(2);
            expect(down / up).toBeGreaterThan(1.3);
            // the net flow through the line: dots per mm × √(Dt/π)
            const net = (3000 / -domain.top) * Math.sqrt((D * 10 * MIN) / Math.PI);
            expect(Math.abs(down - up - net) / net).toBeLessThan(0.15);
        });

        it('counts the same whatever the time step (the frame rate)', () => {
            const fine = crossings(2), coarse = crossings(5);
            expect(Math.abs(fine.down / coarse.down - 1)).toBeLessThan(0.1);
            expect(Math.abs(fine.up / coarse.up - 1)).toBeLessThan(0.1);
        });

        it('repeats with the same seed', () => {
            const a = seededRng(42), b = seededRng(42);
            for (let i = 0; i < 5; i++) expect(a()).toBe(b());
        });
    });
});
