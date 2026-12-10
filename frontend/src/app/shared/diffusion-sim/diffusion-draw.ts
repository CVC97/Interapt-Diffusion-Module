// Drawing for DiffusionSim: one function per view, each given a 2D context in logical pixels. The canvases stay light
// in every design and theme, like the module's figures (white plate). Colour means quantity: the dye has one tone
// everywhere (DYE), filter levels and the needle are graphite, the light band is the lamp's yellow.

import { FILTERS } from './lab-values';
import { NULL_ZONE } from './sim-presets';
import { Walkers } from './diffusion-model';

export const DYE = 'rgb(38, 64, 214)';              // methylene blue: one tone in every view and figure
export const DYE_RGB = [38, 64, 214];
export const NAVY = 'rgb(21, 50, 104)';
export const GRAPHITE = 'rgb(59, 59, 58)';
export const GREY = 'rgb(135, 135, 134)';
export const GRID = 'rgb(225, 227, 230)';
export const GLASS = 'rgb(160, 170, 182)';
export const BAND_FILL = 'rgba(253, 166, 66, 0.55)';
export const BAND_EDGE = 'rgb(214, 118, 16)';
const FONT = '13px "Segoe UI", Arial, sans-serif';
const FONT_SMALL = '11px "Segoe UI", Arial, sans-serif';

const de = (v: number, digits: number) => v.toFixed(digits).replace('.', ',');

/** sizes the canvas for the screen's pixel ratio; drawing then uses logical pixels */
export function setupCanvas(canvas: HTMLCanvasElement, w: number, h: number): CanvasRenderingContext2D | null {
    const ratio = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);
    if (canvas.width !== Math.round(w * ratio)) {
        canvas.width = Math.round(w * ratio);
        canvas.height = Math.round(h * ratio);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, w, h);
    return ctx;
}

function label(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, align: CanvasTextAlign = 'left',
    color = NAVY, font = FONT) {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y);
}

function dashed(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, color = GRAPHITE, dash = [5, 4], width = 1.2) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
}

export function minutesText(seconds: number): string {
    const s = Math.max(0, Math.floor(seconds));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} min`;
}

// ── particles ──────────────────────────────────────────────────────────────

export interface DotsView {
    walkers: Walkers;
    xMin: number; xMax: number;         // the window, mm (x down)
    width: number;                      // the cuvette's width, mm
    time: number;                       // s
    trace: { x: number; y: number }[] | null;
    counter: boolean;
}

export function drawDots(ctx: CanvasRenderingContext2D, W: number, H: number, v: DotsView) {
    const left = 46, right = W - 14, top = 30, bottom = H - 14;
    const ky = (bottom - top) / (v.xMax - v.xMin), kx = (right - left) / v.width;
    const Y = (x: number) => top + (x - v.xMin) * ky;
    const X = (y: number) => left + y * kx;

    // glass and water
    ctx.fillStyle = 'rgb(246, 249, 252)';
    ctx.fillRect(left, top, right - left, bottom - top);
    ctx.strokeStyle = GLASS;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(left, top); ctx.lineTo(left, bottom);
    ctx.moveTo(right, top); ctx.lineTo(right, bottom);
    ctx.stroke();

    // the dots: each stands for very many molecules
    ctx.fillStyle = DYE;
    const { x, y } = v.walkers;
    for (let i = 0; i < x.length; i++) {
        if (x[i] < v.xMin || x[i] > v.xMax) continue;
        ctx.fillRect(X(y[i]) - 1.1, Y(x[i]) - 1.1, 2.2, 2.2);
    }

    // where the interface was at the start
    dashed(ctx, left, Y(0), right, Y(0), GRAPHITE, [6, 5]);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.fillRect(left + 2, Y(0) - 17, 122, 14);
    label(ctx, 'Grenzfläche bei t = 0', left + 5, Y(0) - 10, 'left', GRAPHITE, FONT_SMALL);

    if (v.trace && v.trace.length) {
        ctx.save();
        ctx.strokeStyle = GRAPHITE;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        v.trace.forEach((p, i) => (i ? ctx.lineTo(X(p.y), Y(p.x)) : ctx.moveTo(X(p.y), Y(p.x))));
        ctx.stroke();
        const last = v.trace[v.trace.length - 1];
        ctx.fillStyle = 'white';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(X(last.y), Y(last.x), 5, 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    }

    if (v.counter) {
        const yc = Y(0);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
        ctx.fillRect(right - 128, yc - 24, 120, 48);
        ctx.strokeStyle = GRAPHITE;
        ctx.lineWidth = 1;
        ctx.strokeRect(right - 128, yc - 24, 120, 48);
        label(ctx, `nach unten: ${v.walkers.crossedDown}`, right - 120, yc - 11, 'left', GRAPHITE, FONT_SMALL);
        label(ctx, `nach oben: ${v.walkers.crossedUp}`, right - 120, yc + 11, 'left', GRAPHITE, FONT_SMALL);
    }

    // mm scale on the left, clock on top
    ctx.strokeStyle = GRAPHITE;
    ctx.lineWidth = 1;
    for (let mm = Math.ceil(v.xMin); mm <= v.xMax; mm++) {
        ctx.beginPath();
        ctx.moveTo(left - 6, Y(mm)); ctx.lineTo(left, Y(mm));
        ctx.stroke();
        label(ctx, String(mm), left - 9, Y(mm), 'right', GRAPHITE, FONT_SMALL);
    }
    label(ctx, 'x / mm', 6, top - 14, 'left', GRAPHITE, FONT_SMALL);
    label(ctx, `t = ${minutesText(v.time)}`, right, top - 14, 'right');
}

// ── the cuvette, its shade and the band ────────────────────────────────────

export interface CuvetteView {
    profile: ((x: number) => number) | null;   // c/c₀ in the cuvette; null = not filled
    bandX: number;                      // the band's place in the cuvette, mm from the interface
    bandWidth: number;
    h: number;                          // the height reading
    halfWindow: number;                 // mm shown above and below the band
    dyeDepth: number; waterDepth: number;
    showInterface: boolean;
    title: string;
}

/** vertical mapping shared by the cuvette and the profile beside it: the band stays at the centre, the cuvette moves */
export function cuvetteMap(H: number, v: { bandX: number; halfWindow: number }) {
    const top = 34, bottom = H - 12, cy = (top + bottom) / 2;
    const k = (bottom - top) / (2 * v.halfWindow);
    return { top, bottom, cy, k, Y: (x: number) => cy + (x - v.bandX) * k };
}

export function drawCuvette(ctx: CanvasRenderingContext2D, W: number, H: number, v: CuvetteView) {
    const { top, bottom, cy, k, Y } = cuvetteMap(H, v);
    const left = 92, right = W - 24;
    const surface = Math.max(Y(-v.dyeDepth), top), floor = Math.min(Y(v.waterDepth), bottom);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, top, W, bottom - top);
    ctx.clip();

    // the liquid, row by row: white → dye by concentration
    if (v.profile) {
        for (let py = Math.floor(surface); py < floor; py++) {
            const x = v.bandX + (py + 0.5 - cy) / k;
            const c = v.profile(x);
            const a = Math.min(1, c * 0.92);
            ctx.fillStyle = `rgba(${DYE_RGB[0]}, ${DYE_RGB[1]}, ${DYE_RGB[2]}, ${a.toFixed(3)})`;
            ctx.fillRect(left, py, right - left, 1);
        }
        if (v.showInterface) {
            dashed(ctx, left - 6, Y(0), right + 6, Y(0), GRAPHITE, [6, 4], 1.4);
        }
    } else {
        ctx.fillStyle = 'rgb(248, 248, 248)';
        ctx.fillRect(left, surface, right - left, floor - surface);
    }

    // glass: walls, floor
    ctx.strokeStyle = GLASS;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(left, Y(-v.dyeDepth - 3)); ctx.lineTo(left, Y(v.waterDepth));
    ctx.lineTo(right, Y(v.waterDepth)); ctx.lineTo(right, Y(-v.dyeDepth - 3));
    ctx.stroke();

    // the height scale: moves with the cuvette, read at the index (the band)
    ctx.strokeStyle = GRAPHITE;
    ctx.lineWidth = 1;
    const scaleX = 58;
    for (let mm = Math.floor(v.h - v.halfWindow * 1.1); mm <= v.h + v.halfWindow * 1.1; mm += 0.5) {
        const y = cy + (mm - v.h) * k;
        const whole = Math.abs(mm - Math.round(mm)) < 1e-9;
        ctx.beginPath();
        ctx.moveTo(scaleX, y); ctx.lineTo(scaleX + (whole ? 14 : 8), y);
        ctx.stroke();
        if (whole && Math.round(mm) % 2 === 0) label(ctx, String(Math.round(mm)), scaleX - 4, y, 'right', GRAPHITE, FONT_SMALL);
    }
    ctx.beginPath();
    ctx.moveTo(scaleX, top); ctx.lineTo(scaleX, bottom);
    ctx.stroke();
    ctx.restore();

    // the light band: fixed, the cuvette moves through it
    const bh = Math.max(v.bandWidth * k, 1.5);
    ctx.fillStyle = BAND_FILL;
    ctx.fillRect(scaleX + 16, cy - bh / 2, W - scaleX - 22, bh);
    ctx.strokeStyle = BAND_EDGE;
    ctx.lineWidth = 1;
    ctx.strokeRect(scaleX + 16, cy - bh / 2, W - scaleX - 22, bh);
    // index at the scale
    ctx.fillStyle = GRAPHITE;
    ctx.beginPath();
    ctx.moveTo(scaleX + 16, cy); ctx.lineTo(scaleX + 24, cy - 5); ctx.lineTo(scaleX + 24, cy + 5);
    ctx.closePath();
    ctx.fill();

    label(ctx, v.title, left, 14, 'left');
    label(ctx, 'h / mm', 6, 14, 'left', GRAPHITE, FONT_SMALL);
}

// ── the profile beside the cuvette (x vertical) ────────────────────────────

export interface ProfileView {
    profile: ((x: number) => number) | null;
    bandX: number;
    halfWindow: number;
    levels: boolean;
    filter: number;
}

export function drawProfileVertical(ctx: CanvasRenderingContext2D, W: number, H: number, v: ProfileView) {
    const { top, bottom, cy, k } = cuvetteMap(H, v);
    const left = 16, right = W - 16;
    const X = (c: number) => left + c * (right - left);

    ctx.strokeStyle = GRID;
    ctx.lineWidth = 1;
    ctx.strokeRect(left, top, right - left, bottom - top);

    if (v.levels) {
        for (const c of FILTERS) {
            dashed(ctx, X(c), top, X(c), bottom, c === v.filter ? GRAPHITE : GREY, [4, 4], c === v.filter ? 1.4 : 1);
        }
    }
    // the band
    ctx.fillStyle = 'rgba(253, 166, 66, 0.25)';
    ctx.fillRect(left, cy - 3, right - left, 6);

    if (v.profile) {
        ctx.strokeStyle = DYE;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let py = top; py <= bottom; py += 2) {
            const c = v.profile(v.bandX + (py - cy) / k);
            py === top ? ctx.moveTo(X(c), py) : ctx.lineTo(X(c), py);
        }
        ctx.stroke();
    }

    label(ctx, 'c/c₀', left, 14, 'left');
    label(ctx, '0', X(0), bottom + 8, 'center', GRAPHITE, FONT_SMALL);
    label(ctx, '1', X(1), bottom + 8, 'center', GRAPHITE, FONT_SMALL);
}

// ── the ammeter ────────────────────────────────────────────────────────────

export function drawMeter(ctx: CanvasRenderingContext2D, W: number, H: number, value: number, filterText: string) {
    const cx = W / 2, cy = H * 0.74, r = Math.min(W * 0.42, H * 0.62);
    const angle = (v: number) => -Math.PI / 2 + v * (Math.PI * 0.38);     // ±68°

    // the dial
    ctx.fillStyle = 'rgb(250, 250, 248)';
    ctx.strokeStyle = GRAPHITE;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, r + 14, Math.PI * 1.08, Math.PI * 1.92);
    ctx.lineTo(cx, cy);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // the zero zone
    ctx.fillStyle = 'rgba(59, 59, 58, 0.10)';
    ctx.beginPath();
    ctx.arc(cx, cy, r, angle(-NULL_ZONE) , angle(NULL_ZONE));
    ctx.arc(cx, cy, r - 22, angle(NULL_ZONE), angle(-NULL_ZONE), true);
    ctx.closePath();
    ctx.fill();

    for (let i = -10; i <= 10; i++) {
        const a = angle(i / 10), long = i % 5 === 0;
        ctx.lineWidth = long ? 1.6 : 1;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
        ctx.lineTo(cx + Math.cos(a) * (r - (long ? 14 : 8)), cy + Math.sin(a) * (r - (long ? 14 : 8)));
        ctx.stroke();
    }
    label(ctx, '0', cx + Math.cos(angle(0)) * (r - 26), cy + Math.sin(angle(0)) * (r - 26), 'center', GRAPHITE);
    label(ctx, '−', cx + Math.cos(angle(-1)) * (r - 26), cy + Math.sin(angle(-1)) * (r - 26), 'center', GRAPHITE);
    label(ctx, '+', cx + Math.cos(angle(1)) * (r - 26), cy + Math.sin(angle(1)) * (r - 26), 'center', GRAPHITE);

    // the needle
    const a = angle(value);
    ctx.strokeStyle = GRAPHITE;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * (r - 4), cy + Math.sin(a) * (r - 4));
    ctx.stroke();
    ctx.fillStyle = GRAPHITE;
    ctx.beginPath();
    ctx.arc(cx, cy, 6, 0, 2 * Math.PI);
    ctx.fill();

    label(ctx, 'Strommesser A', 12, 14, 'left');
    label(ctx, `abgeglichen auf ${filterText}`, cx, H - 14, 'center', GRAPHITE, FONT_SMALL);
}

// ── charts (points only: no fit, no slope) ─────────────────────────────────

export interface Series {
    points: [number, number][];
    marker: 'circle' | 'square' | 'triangle';
    label?: string;
}

export interface ChartView {
    series: Series[];
    xMax: number; yMax: number;
    xLabel: string; yLabel: string;
    xStep: number; yStep: number;
    yDigits?: number;
}

function drawMarker(ctx: CanvasRenderingContext2D, x: number, y: number, m: Series['marker'], size = 3.4) {
    ctx.beginPath();
    if (m === 'circle') ctx.arc(x, y, size, 0, 2 * Math.PI);
    else if (m === 'square') ctx.rect(x - size, y - size, 2 * size, 2 * size);
    else { ctx.moveTo(x, y - size * 1.2); ctx.lineTo(x + size * 1.1, y + size * 0.8); ctx.lineTo(x - size * 1.1, y + size * 0.8); ctx.closePath(); }
    ctx.fill();
}

export function drawChart(ctx: CanvasRenderingContext2D, W: number, H: number, v: ChartView) {
    const left = 54, right = W - 14, top = 30, bottom = H - 40;
    const X = (t: number) => left + (t / v.xMax) * (right - left);
    const Y = (y: number) => bottom - (y / v.yMax) * (bottom - top);

    ctx.strokeStyle = GRID;
    ctx.lineWidth = 1;
    for (let t = 0; t <= v.xMax + 1e-9; t += v.xStep) {
        ctx.beginPath(); ctx.moveTo(X(t), top); ctx.lineTo(X(t), bottom); ctx.stroke();
        label(ctx, de(t, 0), X(t), bottom + 12, 'center', GRAPHITE, FONT_SMALL);
    }
    for (let y = 0; y <= v.yMax + 1e-9; y += v.yStep) {
        ctx.beginPath(); ctx.moveTo(left, Y(y)); ctx.lineTo(right, Y(y)); ctx.stroke();
        label(ctx, de(y, v.yDigits ?? 0), left - 6, Y(y), 'right', GRAPHITE, FONT_SMALL);
    }
    ctx.strokeStyle = GRAPHITE;
    ctx.strokeRect(left, top, right - left, bottom - top);
    label(ctx, v.xLabel, (left + right) / 2, H - 10, 'center', GRAPHITE);
    label(ctx, v.yLabel, 8, 14, 'left', GRAPHITE);

    ctx.fillStyle = GRAPHITE;
    for (const s of v.series) {
        for (const [t, y] of s.points) {
            if (t <= v.xMax && y <= v.yMax) drawMarker(ctx, X(t), Y(y), s.marker);
        }
    }
    // legend
    const named = v.series.filter(s => s.label);
    named.forEach((s, i) => {
        const lx = left + 10, ly = top + 12 + i * 18;
        drawMarker(ctx, lx, ly, s.marker);
        label(ctx, s.label!, lx + 10, ly, 'left', GRAPHITE, FONT_SMALL);
    });
}

// ── the profile as in Bild 8.2 (x horizontal) ──────────────────────────────

export interface ErfView {
    profile: (x: number) => number;
    xHalf: number;
    level: number;              // c/c₀ of the marker
    levelX: number;             // where the profile has that level
    time: number;               // s
}

export function drawErf(ctx: CanvasRenderingContext2D, W: number, H: number, v: ErfView) {
    const left = 44, right = W - 14, top = 30, bottom = H - 40;
    const X = (x: number) => left + ((x + v.xHalf) / (2 * v.xHalf)) * (right - left);
    const Y = (c: number) => bottom - c * (bottom - top);

    ctx.strokeStyle = GRID;
    ctx.lineWidth = 1;
    for (let x = -Math.floor(v.xHalf); x <= v.xHalf; x++) {
        ctx.beginPath(); ctx.moveTo(X(x), top); ctx.lineTo(X(x), bottom); ctx.stroke();
        label(ctx, String(x), X(x), bottom + 12, 'center', GRAPHITE, FONT_SMALL);
    }
    for (const c of [0, 0.25, 0.5, 0.75, 1]) {
        ctx.beginPath(); ctx.moveTo(left, Y(c)); ctx.lineTo(right, Y(c)); ctx.stroke();
        label(ctx, de(c, 2), left - 6, Y(c), 'right', GRAPHITE, FONT_SMALL);
    }
    ctx.strokeStyle = GRAPHITE;
    ctx.strokeRect(left, top, right - left, bottom - top);

    // the step at t = 0
    ctx.save();
    ctx.strokeStyle = GREY;
    ctx.lineWidth = 1.2;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(left, Y(1)); ctx.lineTo(X(0), Y(1)); ctx.lineTo(X(0), Y(0)); ctx.lineTo(right, Y(0));
    ctx.stroke();
    ctx.restore();

    // the level and its marker
    dashed(ctx, left, Y(v.level), right, Y(v.level), GRAPHITE, [5, 4]);
    // the profile
    ctx.strokeStyle = DYE;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let px = left; px <= right; px += 1.5) {
        const x = -v.xHalf + ((px - left) / (right - left)) * 2 * v.xHalf;
        const c = v.profile(x);
        px === left ? ctx.moveTo(px, Y(c)) : ctx.lineTo(px, Y(c));
    }
    ctx.stroke();
    if (Math.abs(v.levelX) <= v.xHalf) {
        ctx.fillStyle = 'white';
        ctx.strokeStyle = GRAPHITE;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(X(v.levelX), Y(v.level), 5.5, 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();
    }

    label(ctx, 'c/c₀', 8, 14, 'left', GRAPHITE);
    label(ctx, `t = ${Math.floor(v.time / 60)} min`, right, 14, 'right');
    label(ctx, 'x / mm', (left + right) / 2, H - 10, 'center', GRAPHITE);
}
