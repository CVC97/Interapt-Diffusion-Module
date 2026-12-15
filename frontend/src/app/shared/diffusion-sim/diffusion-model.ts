// The physics of the diffusion module as pure functions: no Angular, no canvas. The pictures and the virtual run's
// data come from the same functions, and diffusion-model.spec.ts tests them.
//
// Units: mm, s, D in mm²/s. x points from the interface into the water (the script's u); the dye (c = c₀) is at x < 0.
// Concentrations are relative, c/c₀ in [0, 1].

// ── erf ───────────────────────────────────────────────────────────────────

/** Abramowitz–Stegun 7.1.26, |error| < 1.5·10⁻⁷ */
export function erf(x: number): number {
    if (x === 0) return 0;      // exact, so that c₀/2 sits exactly at the interface
    const sign = x < 0 ? -1 : 1;
    const a = Math.abs(x);
    const t = 1 / (1 + 0.3275911 * a);
    const poly = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
    return sign * (1 - poly * Math.exp(-a * a));
}

/**
 * erf⁻¹ by Newton's method. Internal only: the module never shows y for c₀/16 or c₀/32 (Auswertung 2, spoiler rule 2),
 * so nothing that reaches the page may print this function's result.
 */
export function erfInv(y: number): number {
    if (y <= -1) return -Infinity;
    if (y >= 1) return Infinity;
    let x = 0;
    for (let i = 0; i < 60; i++) {
        const err = erf(x) - y;
        if (Math.abs(err) < 1e-13) break;
        x -= err / ((2 / Math.sqrt(Math.PI)) * Math.exp(-x * x));
    }
    return x;
}

// ── the profile ───────────────────────────────────────────────────────────

/** t₀ = δ²/(4D): a transition zone of width ~δ left by layering acts like a head start in time */
export function layeringOffset(delta: number, D: number): number {
    return delta > 0 ? (delta * delta) / (4 * D) : 0;
}

/** c/c₀ = ½(1 − erf(x/√(4D(t + t₀)))), Gl. 8.9; at t + t₀ = 0 the ideal step */
export function concentration(x: number, t: number, D: number, t0 = 0): number {
    const tt = t + t0;
    if (tt <= 0) return x < 0 ? 1 : x > 0 ? 0 : 0.5;
    return 0.5 * (1 - erf(x / Math.sqrt(4 * D * tt)));
}

/** where the level c/c₀ sits at time t: x = y·√(4D(t + t₀)) with erf(y) = 1 − 2c/c₀ (internal, see erfInv) */
export function levelPosition(c: number, t: number, D: number, t0 = 0): number {
    return erfInv(1 - 2 * c) * Math.sqrt(4 * D * Math.max(t + t0, 0));
}

/**
 * The same layering in a closed cuvette: dye on [−dyeDepth, 0], water on [0, waterDepth], walls that nothing passes
 * (method of images). Only for the test that the walls don't matter at the lab's times.
 */
export function concentrationBounded(x: number, t: number, D: number, dyeDepth: number, waterDepth: number): number {
    if (t <= 0) return concentration(x, 0, D);
    const s = Math.sqrt(4 * D * t);
    const A = -dyeDepth, L = dyeDepth + waterDepth;
    // the dye interval [A, 0] mirrored at the wall A gives [2A, 0], repeated with period 2L
    let c = 0;
    for (let k = -4; k <= 4; k++) {
        const a = 2 * A + 2 * k * L, b = 2 * k * L;
        c += 0.5 * (erf((b - x) / s) - erf((a - x) / s));
    }
    return c;
}

// ── light, slit and bridge ────────────────────────────────────────────────

/** T = 10^(−A₀·c/c₀): the more dye, the less light (Lambert-Beer) */
export function transmission(c: number, absorbance: number): number {
    return Math.pow(10, -absorbance * c);
}

export interface BandParams {
    D: number;
    t0: number;
    absorbance: number;
    width: number;          // band height in mm; 0 = a line
}

/**
 * Light behind the cuvette, relative to clear water, for a band centred at x. The intensity is averaged over the
 * band, not the concentration: with a band wide compared with the profile this nonlinear average biases the reading.
 */
export function bandIntensity(x: number, t: number, p: BandParams, points = 31): number {
    if (p.width <= 0) return transmission(concentration(x, t, p.D, p.t0), p.absorbance);
    let sum = 0;
    for (let i = 0; i < points; i++) {
        const xi = x - p.width / 2 + (p.width * (i + 0.5)) / points;     // midpoint rule
        sum += transmission(concentration(xi, t, p.D, p.t0), p.absorbance);
    }
    return sum / points;
}

/** the photoresistor: R = R_n·(I/I_n)^(−γ), so R = R_n exactly when I = I_n */
export function photoResistance(I: number, In: number, gamma: number, Rn: number): number {
    return Rn * Math.pow(I / In, -gamma);
}

/**
 * The ammeter in the bridge, nulled with the filter's intensity I_n: −1 … +1 (full scale). Positive = less light
 * than with the filter = more dye than the filter's concentration. Zero only at I = I_n, whatever γ and R_n are.
 */
export function needle(I: number, In: number, gamma: number, Rn = 1000, gain = 6): number {
    const R = photoResistance(I, In, gamma, Rn);
    const v = (gain * (R - Rn)) / (R + Rn);
    return Math.max(-1, Math.min(1, v));
}

/** the height control moves in steps of the scale's reading resolution */
export function quantize(h: number, resolution: number): number {
    return resolution > 0 ? Math.round(h / resolution) * resolution : h;
}

/** a null by bisection: the band position where the needle reads zero, between lo (dye side) and hi (water side) */
export function nullPosition(f: (x: number) => number, lo: number, hi: number): number {
    let a = lo, b = hi, fa = f(a);
    for (let i = 0; i < 80; i++) {
        const m = (a + b) / 2, fm = f(m);
        if (fm === 0) return m;
        if (Math.sign(fm) === Math.sign(fa)) { a = m; fa = fm; } else b = m;
    }
    return (a + b) / 2;
}

// ── random numbers (seeded, so a run and the tests repeat) ────────────────

export type Rng = () => number;

/** mulberry32: uniform in [0, 1) */
export function seededRng(seed: number): Rng {
    let s = seed >>> 0;
    return () => {
        s = (s + 0x6d2b79f5) >>> 0;
        let t = s;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

/** standard normal (Box–Muller) */
export function gaussian(rng: Rng): number {
    let u = 0;
    while (u === 0) u = rng();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rng());
}

// ── the particle picture ──────────────────────────────────────────────────

export interface Walkers {
    x: Float64Array;        // vertical, mm, as the profile's x (into the water)
    y: Float64Array;        // horizontal, mm, only for the look
    x0: Float64Array;       // where each started: for the mean square displacement
    xCounted: Float64Array; // where each was at the last count (countCrossings)
    crossedDown: number;    // crossings of the interface x = 0 since the start, from count to count
    crossedUp: number;
}

export interface WalkDomain {
    top: number;            // the reservoir's top (negative): far above the drawn window, so it doesn't run dry
    bottom: number;         // the water's bottom
    width: number;          // the cuvette's width (y from 0 to width)
}

/** n dots spread evenly through the dye, x in [top, 0] */
export function initWalkers(n: number, domain: WalkDomain, rng: Rng): Walkers {
    const x = new Float64Array(n), y = new Float64Array(n);
    for (let i = 0; i < n; i++) {
        x[i] = domain.top * rng();
        y[i] = domain.width * rng();
    }
    return { x, y, x0: Float64Array.from(x), xCounted: Float64Array.from(x), crossedDown: 0, crossedUp: 0 };
}

const reflect = (v: number, lo: number, hi: number) => (v < lo ? 2 * lo - v : v > hi ? 2 * hi - v : v);

/**
 * One time step: each dot takes a random step of rms √(2DΔt) up or down, independent of every other dot, and
 * independent of where the others are. No force, no preferred direction. Walls reflect.
 */
export function stepWalkers(w: Walkers, dt: number, D: number, domain: WalkDomain, rng: Rng): void {
    const s = Math.sqrt(2 * D * dt);
    const sy = s * 0.6;     // sideways only for the look
    for (let i = 0; i < w.x.length; i++) {
        w.x[i] = reflect(w.x[i] + s * gaussian(rng), domain.top, domain.bottom);
        w.y[i] = reflect(w.y[i] + sy * gaussian(rng), 0, domain.width);
    }
}

/** simulated seconds between two counts of the crossings */
export const COUNT_INTERVAL = 30;

/**
 * Counts the dots that changed sides since the last count. Call it every COUNT_INTERVAL, not every step: a random walk
 * crosses the line the more often the finer its steps, so a count per step depends on the frame rate, and its large
 * totals hide the excess. The excess down − up (the net flow) doesn't depend on the interval.
 */
export function countCrossings(w: Walkers): void {
    for (let i = 0; i < w.x.length; i++) {
        if (w.xCounted[i] < 0 && w.x[i] >= 0) w.crossedDown++;
        else if (w.xCounted[i] >= 0 && w.x[i] < 0) w.crossedUp++;
    }
    w.xCounted.set(w.x);
}

/** ⟨Δx²⟩ of all dots from their start (in one dimension it grows as 2Dt) */
export function meanSquareDisplacement(w: Walkers): number {
    let sum = 0;
    for (let i = 0; i < w.x.length; i++) {
        const d = w.x[i] - w.x0[i];
        sum += d * d;
    }
    return sum / w.x.length;
}

/** the dots' density in bins between lo and hi, relative to the reservoir's (dots per mm in the dye at t = 0) */
export function walkerDensity(w: Walkers, lo: number, hi: number, bins: number, reservoirDensity: number): number[] {
    const counts = new Array<number>(bins).fill(0);
    const width = (hi - lo) / bins;
    for (let i = 0; i < w.x.length; i++) {
        const k = Math.floor((w.x[i] - lo) / width);
        if (k >= 0 && k < bins) counts[k]++;
    }
    return counts.map(n => n / width / reservoirDensity);
}
