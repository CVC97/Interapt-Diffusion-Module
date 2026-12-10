import { Component, Input, computed, signal } from '@angular/core';

export interface PlotSeries {
    points: [number, number][];
    marker: 'circle' | 'square' | 'triangle' | 'diamond';
    label: string;
}

interface Tick { v: number; text: string; pos: number }

/** a 'nice' axis from 0 (or the data's minimum, if negative) to at least max: 1, 2 or 5 × 10ⁿ per step */
export function niceAxis(min: number, max: number, target = 5, fromZero = true): { lo: number; hi: number; step: number } {
    const lo0 = fromZero ? Math.min(0, min) : min, span = Math.max(max - lo0, 1e-9);
    const raw = span / target, mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const step = [1, 2, 5, 10].map(f => f * mag).find(s => s >= raw)!;
    const lo = Math.floor(lo0 / step) * step;
    return { lo, hi: Math.max(Math.ceil(max / step) * step, lo + step), step };
}

const W = 520, H = 340, L = 62, R = 14, T = 16, B = 48;



// Points only (Carlo's rule for this module: no fit line, no slope readout, design_notes.md section 2). The start of
// the roadmap's shared "linearisation" block. An SVG on the figures' white plate, so it reads the same in every design.
@Component({
    selector: 'app-points-plot',
    standalone: true,
    templateUrl: './points-plot.html',
    styleUrl: './points-plot.css',
})
export class PointsPlot {
    private readonly data = signal<PlotSeries[]>([]);
    @Input() set series(value: PlotSeries[]) { this.data.set(value); }
    @Input() xLabel = '';
    @Input() yLabel = '';
    @Input() caption = '';
    /** false: the x axis spans the data only (scale readings far from zero) */
    @Input() xFromZero = true;

    readonly W = W;
    readonly H = H;
    readonly L = L;
    readonly T = T;
    readonly plotW = W - L - R;
    readonly plotH = H - T - B;

    private readonly fmt = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 3, useGrouping: false });

    readonly axes = computed(() => {
        const pts = this.data().flatMap(s => s.points).filter(([x, y]) => Number.isFinite(x) && Number.isFinite(y));
        const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
        const empty = pts.length === 0;
        const x = empty ? { lo: 0, hi: 1, step: 0.2 } : niceAxis(Math.min(...xs), Math.max(...xs), 5, this.xFromZero);
        const y = empty ? { lo: 0, hi: 1, step: 0.2 } : niceAxis(Math.min(...ys), Math.max(...ys));
        const X = (v: number) => L + ((v - x.lo) / (x.hi - x.lo)) * this.plotW;
        const Y = (v: number) => T + this.plotH - ((v - y.lo) / (y.hi - y.lo)) * this.plotH;
        const ticks = (a: typeof x, to: (v: number) => number): Tick[] => {
            const out: Tick[] = [];
            for (let v = a.lo; v <= a.hi + a.step / 2; v += a.step) out.push({ v, text: this.fmt.format(Math.round(v / a.step) * a.step), pos: to(v) });
            return out;
        };
        return {
            xTicks: ticks(x, X), yTicks: ticks(y, Y),
            series: this.data().map(s => ({ ...s, xy: s.points.filter(([px, py]) => Number.isFinite(px) && Number.isFinite(py)).map(([px, py]) => [X(px), Y(py)]) })),
            empty,
        };
    });

    trianglePath(x: number, y: number): string {
        return `M${x},${y - 5.5} L${x + 5},${y + 3.5} L${x - 5},${y + 3.5} Z`;
    }

    diamondPath(x: number, y: number): string {
        return `M${x},${y - 5.5} L${x + 5},${y} L${x},${y + 5.5} L${x - 5},${y} Z`;
    }
}
