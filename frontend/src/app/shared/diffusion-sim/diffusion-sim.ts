import {
    AfterViewInit, Component, ElementRef, Inject, Input, NgZone, OnDestroy, OnInit, PLATFORM_ID, QueryList, ViewChildren,
    computed, signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { SimGateService } from '../../core/services/sim-gate';
import { VirtualRunService } from '../../core/services/virtual-run';
import { COUNT_INTERVAL, Rng, Walkers, concentration, countCrossings, initWalkers, layeringOffset, levelPosition, meanSquareDisplacement, seededRng, stepWalkers } from './diffusion-model';
import {
    ChartView, Series, drawChart, drawCuvette, drawDots, drawErf, drawMeter, drawProfileVertical, setupCanvas,
} from './diffusion-draw';
import { FILTERS, LAB, filterLabel } from './lab-values';
import { RunEngine, newRun, stopwatchText } from './run-engine';
import { NULL_ZONE, SIM_PRESETS, SimControl, SimEmbedConfig, SimHelper, SimProgress, SimShow, SimSliderKey, SimValues, SimView } from './sim-presets';



/** logical size of each view's canvas; the row scales them together (flex-grow ∝ width) */
const VIEW_SIZE: Record<SimView, [number, number]> = {
    dots: [380, 460], cuvette: [290, 460], profile: [160, 460], meter: [300, 230],
    msd: [400, 460], erf: [460, 340], x2t: [400, 340],
};

const VIEW_LABEL: Record<SimView, string> = {
    dots: 'Farbstoffteilchen in der Küvette, als Punkte',
    cuvette: 'Küvette mit Farbstoff, Lichtstreifen und Höhenskala',
    profile: 'Konzentrationsprofil c/c₀ neben der Küvette',
    meter: 'Strommesser der Messbrücke',
    msd: 'Mittleres Verschiebungsquadrat gegen die Zeit',
    erf: 'Konzentrationsprofil c/c₀ gegen x',
    x2t: 'x² des markierten Niveaus gegen die Zeit',
};

const WALKERS = 3000;
const WALK_DOMAIN = { top: -16, bottom: LAB.waterDepth, width: LAB.cuvetteWidth };
const WALK_MAX = 120 * 60;          // s: the walk pauses itself here
const PROFILE_MAX = 100 * 60;
const PROFILE_SPEED = 60;           // p3: one simulated minute per second
const BRIDGE_H0 = 25;               // p4: where the interface sits on the scale (fixed, the profile is shown on demand)



// The diffusion module's simulation (design_notes.md, sections 4–6): a canvas simulation in the page, one component
// for every embed, configured by SIM_PRESETS[presetId]. The physics is in diffusion-model.ts, the measurement in
// run-engine.ts; this component only runs the clock, draws and offers the panel.
@Component({
    selector: 'app-diffusion-sim',
    imports: [],
    templateUrl: './diffusion-sim.html',
    styleUrl: './diffusion-sim.css',
    host: { ngSkipHydration: 'true' },
})
export class DiffusionSim implements OnInit, AfterViewInit, OnDestroy {
    @Input({ required: true }) presetId!: string;
    @ViewChildren('canvas') canvasRefs!: QueryList<ElementRef<HTMLCanvasElement>>;

    config!: SimEmbedConfig;
    readonly values = signal<SimValues>(null!);
    readonly show = signal<SimShow>(null!);
    readonly paused = signal(false);
    readonly failed = signal(false);
    readonly message = signal('');
    /** ticks a few times a second, so the panel's clocks follow the simulation */
    readonly clock = signal(0);
    /** the panel's text readouts, a snapshot taken on each tick (the engine itself changes outside change detection) */
    readonly readoutList = signal<string[]>([]);

    private isBrowser: boolean;
    private raf = 0;
    private last = 0;
    private lastPanel = 0;

    // walk
    private rng: Rng = seededRng(1);
    private walkers: Walkers | null = null;
    private untilCount = COUNT_INTERVAL;    // simulated seconds to the next count of the crossings
    private traced = 0;
    private trace: { x: number; y: number }[] = [];
    private msd: [number, number][] = [];
    // profile
    private levelPoints = new Map<number, Map<number, number>>();
    // bridge and free: their own engine; run: the student's (VirtualRunService)
    private engine: RunEngine | null = null;

    private progress: SimProgress = { simTime: 0, maxTimeMin: 0, levelPoints: new Map(), nulled: new Set(), readings: [] };

    readonly sliders = computed(() => this.ofKind('slider'));
    readonly switches = computed(() => this.ofKind('switch'));
    readonly buttons = computed(() => this.ofKind('button'));

    private readonly numberFormat = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 2, useGrouping: false });

    constructor(
        @Inject(PLATFORM_ID) platformId: Object,
        private zone: NgZone,
        public simGate: SimGateService,
        private run: VirtualRunService,
    ) {
        this.isBrowser = isPlatformBrowser(platformId);
    }

    ngOnInit() {
        const config = SIM_PRESETS[this.presetId];
        if (!config) throw new Error(`Unknown simulation preset: ${this.presetId}`);
        this.config = config;
        this.start();
    }

    ngAfterViewInit() {
        if (!this.isBrowser) return;
        const probe = this.canvasRefs.first?.nativeElement.getContext('2d');
        if (!probe) {
            // no canvas: never block a student on technology
            this.failed.set(true);
            this.simGate.markReached(this.config.id);
            return;
        }
        this.zone.runOutsideAngular(() => {
            this.last = performance.now();
            this.raf = requestAnimationFrame(this.frame);
        });
    }

    ngOnDestroy() {
        if (this.raf) cancelAnimationFrame(this.raf);
        if (this.config?.mode === 'run') this.run.flush();
    }

    // ── state ──────────────────────────────────────────────────────────────

    /** the page's start values (also Zurücksetzen) */
    private start() {
        const c = this.config;
        this.values.set({ ...c.values });
        this.show.set({ ...c.show });
        this.message.set('');
        this.progress.simTime = 0;
        switch (c.mode) {
            case 'walk': {
                this.rng = seededRng(Math.floor(Math.random() * 2 ** 31));
                this.walkers = initWalkers(WALKERS, WALK_DOMAIN, this.rng);
                this.untilCount = COUNT_INTERVAL;
                // trace a dot that starts just above the interface: it has the best chance to cross it
                let best = 0;
                for (let i = 0; i < WALKERS; i++) if (Math.abs(this.walkers.x[i] + 0.4) < Math.abs(this.walkers.x[best] + 0.4)) best = i;
                this.traced = best;
                this.trace = [];
                this.msd = [[0, 0]];
                this.paused.set(false);
                break;
            }
            case 'profile':
                this.levelPoints = new Map();
                this.paused.set(false);
                break;
            case 'bridge':
                this.engine = new RunEngine(newRun(1, {
                    D: LAB.D_SCRIPT, delta: 0,
                    cuvettes: [{ started: 0, h0: BRIDGE_H0 }, { started: null, h0: BRIDGE_H0 }],
                    filter: FILTERS[c.values.filter], h: c.values.height,
                }), { filterCost: 0, frozenAt: c.frozenAt });
                this.paused.set(false);
                break;
            case 'free': {
                const e = new RunEngine(newRun(Math.floor(Math.random() * 2 ** 31)), { filterCost: LAB.filterChangeSeconds });
                e.state.bandWidth = c.values.bandWidth;
                e.state.delta = c.values.delta;
                e.state.resolution = c.values.resolution;
                e.setFilter(FILTERS[c.values.filter]);
                e.state.labTime = 0;
                this.engine = e;
                this.paused.set(false);
                break;
            }
            case 'run':
                this.engine = null;     // the service's
                this.paused.set(true);  // the clock starts with "Weiter", once the student has read the task
                break;
        }
        this.readoutList.set(this.readouts());
    }

    /** the engine the cuvette, profile and meter views show */
    private get activeEngine(): RunEngine | null {
        return this.config.mode === 'run' ? this.run.run : this.engine;
    }

    get gateReached(): boolean {
        return this.simGate.isReached(this.config.id);
    }

    // ── the clock ──────────────────────────────────────────────────────────

    private frame = (now: number) => {
        const dt = Math.min(0.1, Math.max(0, (now - this.last) / 1000));
        this.last = now;
        if (!this.paused()) this.step(dt);
        this.draw();
        this.checkGate();
        if (now - this.lastPanel > 250) {
            this.lastPanel = now;
            this.zone.run(() => this.tick());
        }
        this.raf = requestAnimationFrame(this.frame);
    };

    /** advances the simulation by dt seconds of real time */
    step(dt: number) {
        const c = this.config, v = this.values();
        switch (c.mode) {
            case 'walk': {
                let remaining = dt * v.timeScale;
                while (remaining > 0 && this.walkers) {
                    const h = Math.min(remaining, 5, this.untilCount);
                    stepWalkers(this.walkers, h, LAB.D_SCRIPT, WALK_DOMAIN, this.rng);
                    this.progress.simTime += h;
                    remaining -= h;
                    this.untilCount -= h;
                    if (this.untilCount <= 0) {
                        countCrossings(this.walkers);
                        this.untilCount = COUNT_INTERVAL;
                    }
                }
                if (this.walkers) {
                    const i = this.traced;
                    this.trace.push({ x: this.walkers.x[i], y: this.walkers.y[i] });
                    if (this.trace.length > 900) this.trace.shift();
                    const lastT = this.msd[this.msd.length - 1][0];
                    if (this.progress.simTime / 60 - lastT >= 0.5) {
                        this.msd.push([this.progress.simTime / 60, meanSquareDisplacement(this.walkers)]);
                    }
                }
                if (this.progress.simTime >= WALK_MAX) this.zone.run(() => this.paused.set(true));
                break;
            }
            case 'profile': {
                const t = Math.min(PROFILE_MAX, v.timeMin * 60 + dt * PROFILE_SPEED);
                this.setProfileTime(t / 60);
                if (t >= PROFILE_MAX) this.zone.run(() => this.paused.set(true));
                break;
            }
            case 'free':
                this.engine?.advance(dt * v.timeScale);
                break;
            case 'run':
                this.run.advance(dt * v.timeScale);
                break;
        }
    }

    private setProfileTime(minutes: number) {
        this.values.update(v => ({ ...v, timeMin: minutes }));
        this.progress.maxTimeMin = Math.max(this.progress.maxTimeMin, minutes);
        this.sampleLevel();
    }

    /** p3: one point of the marked level per simulated minute */
    private sampleLevel() {
        const v = this.values(), levels = this.config.levels ?? [];
        const c = levels[v.level];
        if (c === undefined) return;
        const minute = Math.round(v.timeMin);
        if (minute <= 0) return;
        let pts = this.levelPoints.get(v.level);
        if (!pts) this.levelPoints.set(v.level, pts = new Map());
        pts.set(minute, levelPosition(c, minute * 60, LAB.D_SCRIPT) ** 2);
        this.progress.levelPoints.set(v.level, pts.size);
    }

    private checkGate() {
        const c = this.config;
        if (!c.gate || this.gateReached) return;
        if (c.mode === 'bridge' && this.engine && Math.abs(this.engine.needle()) <= NULL_ZONE) {
            this.progress.nulled.add(this.engine.state.filter);
        }
        if (c.mode === 'run') this.progress.readings = this.run.readings();
        if (c.gate(this.progress)) this.zone.run(() => this.simGate.markReached(c.id));
    }

    // ── drawing ────────────────────────────────────────────────────────────

    private draw() {
        if (!this.canvasRefs) return;
        const views = this.views;
        this.canvasRefs.forEach((ref, i) => {
            const view = views[i];
            if (!view) return;
            const [W, H] = VIEW_SIZE[view];
            const ctx = setupCanvas(ref.nativeElement, W, H);
            if (ctx) this.drawView(ctx, view, W, H);
        });
    }

    private drawView(ctx: CanvasRenderingContext2D, view: SimView, W: number, H: number) {
        const show = this.show(), v = this.values(), e = this.activeEngine;
        switch (view) {
            case 'dots':
                if (this.walkers) drawDots(ctx, W, H, {
                    walkers: this.walkers, xMin: -4, xMax: 4, width: WALK_DOMAIN.width, time: this.progress.simTime,
                    trace: show.trace ? this.trace : null, counter: show.counter,
                });
                break;
            case 'msd': {
                const tMax = Math.max(30, Math.ceil(this.progress.simTime / 600) * 10);
                const yMax = Math.ceil(2 * LAB.D_SCRIPT * tMax * 60 * 1.25 * 2) / 2;
                drawChart(ctx, W, H, {
                    series: [{ points: this.msd, marker: 'circle' }], xMax: tMax, yMax,
                    xLabel: 't / min', yLabel: '⟨Δx²⟩ / mm²', xStep: tMax > 60 ? 20 : 10, yStep: yMax > 4 ? 1 : 0.5, yDigits: yMax > 4 ? 0 : 1,
                });
                break;
            }
            case 'erf': {
                const t = v.timeMin * 60, c = this.config.levels?.[v.level] ?? 0.5;
                drawErf(ctx, W, H, {
                    profile: x => concentration(x, t, LAB.D_SCRIPT), xHalf: 4, level: c,
                    levelX: t > 0 ? levelPosition(c, t, LAB.D_SCRIPT) : 0, time: t,
                });
                break;
            }
            case 'x2t': {
                const markers: Series['marker'][] = ['circle', 'square', 'triangle'];
                const series: Series[] = [...this.levelPoints.entries()].sort((a, b) => a[0] - b[0]).map(([i, pts]) => ({
                    points: [...pts.entries()].map(([m, x2]) => [m, x2] as [number, number]),
                    marker: markers[i % 3], label: `c₀/${Math.round(1 / (this.config.levels![i]))}`,
                }));
                const chart: ChartView = { series, xMax: 100, yMax: 7, xLabel: 't / min', yLabel: 'x² / mm²', xStep: 20, yStep: 1 };
                drawChart(ctx, W, H, chart);
                break;
            }
            case 'cuvette':
                if (!e) break;
                drawCuvette(ctx, W, H, {
                    profile: this.profileOf(e), bandX: e.bandX(), bandWidth: e.state.bandWidth, h: e.state.h,
                    halfWindow: 6, dyeDepth: LAB.dyeDepth, waterDepth: LAB.waterDepth, showInterface: show.interface,
                    title: this.config.mode === 'run' ? `Küvette ${e.state.inBeam}` : 'Küvette',
                });
                break;
            case 'profile':
                if (!e) break;
                drawProfileVertical(ctx, W, H, {
                    profile: this.profileOf(e), bandX: e.bandX(), halfWindow: 6, levels: show.levels || this.config.mode === 'bridge',
                    filter: e.state.filter,
                });
                break;
            case 'meter':
                if (!e) break;
                drawMeter(ctx, W, H, e.needle(Math.random() * 2 - 1), `c₀/${Math.round(1 / e.state.filter)}`);
                break;
        }
    }

    private profileOf(e: RunEngine): (x: number) => number {
        const t = e.profileTime(), D = e.state.D, t0 = layeringOffset(e.state.delta, D);
        return x => concentration(x, t, D, t0);
    }

    // ── the panel ──────────────────────────────────────────────────────────

    get views(): SimView[] {
        return this.config.views.filter(v => v !== 'profile' || this.show().profile);
    }

    canvasFlex(view: SimView): string {
        return `${VIEW_SIZE[view][0]} 1 0`;
    }

    canvasSize(view: SimView): [number, number] {
        return VIEW_SIZE[view];
    }

    viewLabel(view: SimView): string {
        return VIEW_LABEL[view];
    }

    sliderValue(key: SimSliderKey): number {
        this.clock();
        const e = this.activeEngine;
        if (e && this.config.mode !== 'walk' && this.config.mode !== 'profile') {
            if (key === 'filter') return FILTERS.indexOf(e.state.filter as typeof FILTERS[number]);
            if (key === 'height') return e.state.h;
            if (key === 'bandWidth') return e.state.bandWidth;
            if (key === 'delta') return e.state.delta;
            if (key === 'resolution') return e.state.resolution;
        }
        if (key === 'timeMin') return Math.floor(this.values().timeMin);
        return this.values()[key];
    }

    sliderText(c: Extract<SimControl, { kind: 'slider' }>): string {
        const value = this.sliderValue(c.key);
        if (c.list) return c.list[value] ?? '';
        const digits = c.key === 'height' ? 2 : undefined;
        const text = digits !== undefined ? value.toFixed(digits).replace('.', ',') : this.numberFormat.format(value);
        return text + (c.unit ? ' ' + c.unit : '');
    }

    /** sliders act while dragging; only a filter change waits for the release (it costs lab time) */
    onSliderInput(key: SimSliderKey, event: Event) {
        if (key === 'filter') return;
        this.setValue(key, Number((event.target as HTMLInputElement).value));
    }

    onSliderChange(key: SimSliderKey, event: Event) {
        this.setValue(key, Number((event.target as HTMLInputElement).value));
    }

    setValue(key: SimSliderKey, value: number) {
        const e = this.activeEngine;
        const toRun = this.config.mode === 'run';
        switch (key) {
            case 'filter':
                if (toRun) this.run.setFilter(FILTERS[value]); else e?.setFilter(FILTERS[value]);
                break;
            case 'height':
                if (toRun) this.run.setHeight(value); else e?.setHeight(value);
                break;
            case 'bandWidth': if (e) e.state.bandWidth = value; break;
            case 'delta': if (e) e.state.delta = value; break;
            case 'resolution': if (e) { e.state.resolution = value; e.setHeight(e.state.h); } break;
            case 'timeMin':
                this.setProfileTime(value);
                break;
            case 'level':
                this.values.update(v => ({ ...v, level: value }));
                this.sampleLevel();
                break;
            case 'timeScale':
                this.values.update(v => ({ ...v, timeScale: value }));
                break;
        }
        this.tick();
    }

    /** the height's step buttons: one reading step up or down */
    nudge(direction: 1 | -1) {
        const e = this.activeEngine;
        if (!e) return;
        this.setValue('height', e.state.h + direction * e.state.resolution);
    }

    isOn(helper: SimHelper): boolean {
        return this.show()[helper];
    }

    onSwitch(helper: SimHelper, event: Event) {
        const on = (event.target as HTMLInputElement).checked;
        this.show.update(s => ({ ...s, [helper]: on }));
    }

    onButton(control: SimControl) {
        if (control.kind !== 'button') return;
        if (control.action === 'switchCuvette') {
            const first = this.run.state.cuvettes[1].started === null;
            this.run.switchCuvette();
            this.message.set(first
                ? 'Küvette 1 beiseitegestellt. Küvette 2 ist geschichtet, Stoppuhr 2 läuft.'
                : `Küvette ${this.run.state.inBeam} steht jetzt im Strahl.`);
        } else if (control.action === 'record') {
            const page = this.config.runPage ?? 1;
            const r = this.run.record(VirtualRunService.measurementFor(page, this.run.state.inBeam));
            if (r) this.message.set(`Notiert: Messung (${r.measurement}), Küvette ${r.cuvette}, Filter c₀/${Math.round(1 / r.filter)}, `
                + `t = ${stopwatchText(r.t)}, h = ${r.h.toFixed(2).replace('.', ',')} mm`);
        }
        this.tick();
    }

    togglePause() {
        const next = !this.paused();
        if (!next && this.config.mode === 'profile' && this.values().timeMin >= 100) this.setProfileTime(0);
        if (!next && this.config.mode === 'walk' && this.progress.simTime >= WALK_MAX) this.start();
        this.paused.set(next);
        if (next && this.config.mode === 'run') this.run.flush();
        this.tick();
    }

    get resettable(): boolean {
        return this.config.mode !== 'run';
    }

    reset() {
        this.start();
    }

    /** refreshes what the panel shows of the running simulation */
    private tick() {
        this.clock.update(v => v + 1);
        this.readoutList.set(this.readouts());
    }

    /** the panel's text readouts (stopwatches, the cuvette in the beam, the clock) */
    private readouts(): string[] {
        const mode = this.config.mode;
        if (mode === 'run') {
            const e = this.run.run;
            return [
                `Stoppuhr 1: ${stopwatchText(e.stopwatch(1))}`,
                `Stoppuhr 2: ${stopwatchText(e.stopwatch(2))}`,
                `Im Strahl: Küvette ${e.state.inBeam}`,
            ];
        }
        if (mode === 'free' && this.engine) return [`Stoppuhr: ${stopwatchText(this.engine.stopwatch(1))}`];
        return [];
    }

    filterName(c: number): string {
        return filterLabel(c);
    }

    private ofKind<K extends SimControl['kind']>(kind: K): Extract<SimControl, { kind: K }>[] {
        return this.config.controls.filter((c): c is Extract<SimControl, { kind: K }> => c.kind === kind);
    }
}
