import { Injectable, Inject, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Session } from './session';
import { STORAGE_PREFIX } from './storage-prefix';
import { CuvetteNo, MeasurementNo, Reading, RunEngine, RunState, newRun } from '../../shared/diffusion-sim/run-engine';
import { LAB } from '../../shared/diffusion-sim/lab-values';



/**
 * The student's virtual run (Virtueller Versuch, p6): one run per student, kept in localStorage under the module's
 * prefix, so it survives sub-page changes and reloads. Lab time advances only while the run's embed is open and not
 * paused; wall time doesn't count. Nothing of it goes to the server (design_notes.md, section 4: tracking).
 */
@Injectable({ providedIn: 'root' })
export class VirtualRunService {
    private isBrowser: boolean;
    private engine: RunEngine | null = null;
    private loadedFor: string | null = null;
    private lastSave = 0;

    /** bumped on every change, so templates reading the run re-render */
    readonly version = signal(0);

    constructor(@Inject(PLATFORM_ID) platformId: Object, private session: Session) {
        this.isBrowser = isPlatformBrowser(platformId);
    }

    private get key(): string {
        return STORAGE_PREFIX + 'virtual-run_' + (this.session.sessionId() ?? 'unknown');
    }

    /** the run, loaded for the current student (a new student on a shared computer gets their own) */
    get run(): RunEngine {
        if (!this.engine || this.loadedFor !== this.key) {
            this.loadedFor = this.key;
            this.engine = new RunEngine(this.load() ?? newRun(this.newSeed()), { filterCost: LAB.filterChangeSeconds });
        }
        return this.engine;
    }

    get state(): RunState {
        return this.run.state;
    }

    readings(measurement?: MeasurementNo): Reading[] {
        this.version();
        return measurement ? this.state.readings.filter(r => r.measurement === measurement) : this.state.readings;
    }

    advance(dt: number) {
        this.run.advance(dt);
        this.changed(false);
    }

    setFilter(c: number) { this.run.setFilter(c); this.changed(); }
    setHeight(h: number) { this.run.setHeight(h); this.changed(); }
    switchCuvette() { this.run.switchCuvette(); this.changed(); }

    record(measurement: MeasurementNo): Reading | null {
        const r = this.run.record(measurement);
        this.changed();
        return r;
    }

    remove(id: number) { this.run.remove(id); this.changed(); }

    /** the student's interface position for a cuvette (Auswerten): x = h − zero */
    zero(cuvette: CuvetteNo): number | null {
        this.version();
        return this.state.zero?.[cuvette - 1] ?? null;
    }

    setZero(cuvette: CuvetteNo, value: number | null) {
        const z: [number | null, number | null] = [...(this.state.zero ?? [null, null])] as [number | null, number | null];
        z[cuvette - 1] = value;
        this.state.zero = z;
        this.changed();
    }

    /** the run's D in 10⁻¹⁰ m²/s, for the number question; null until (1) and (2) have a few readings each */
    referenceD(): number | null {
        this.version();
        const enough = this.readings(1).length >= 3 && this.readings(2).length >= 3;
        return enough ? this.state.D * 1e4 : null;
    }

    /** throws the run away and starts a new one, with a new D */
    restart() {
        this.engine = new RunEngine(newRun(this.newSeed()), { filterCost: LAB.filterChangeSeconds });
        this.loadedFor = this.key;
        this.changed();
    }

    /** the measurement a reading on this sub-page belongs to: (1)/(2) on page 1, (3)/(4) on page 2 */
    static measurementFor(page: 1 | 2, cuvette: CuvetteNo): MeasurementNo {
        if (page === 1) return cuvette === 1 ? 1 : 2;
        return cuvette === 2 ? 3 : 4;
    }

    /** writes the run now (the embed calls it when it pauses or closes) */
    flush() {
        this.save();
    }

    private changed(saveNow = true) {
        this.version.update(v => v + 1);
        const now = Date.now();
        if (saveNow || now - this.lastSave > 2000) this.save();
    }

    private save() {
        if (!this.isBrowser || !this.engine) return;
        this.lastSave = Date.now();
        try {
            localStorage.setItem(this.key, JSON.stringify(this.engine.state));
        } catch { /* storage full or blocked: the run lives on in memory */ }
    }

    private load(): RunState | null {
        if (!this.isBrowser) return null;
        try {
            const raw = localStorage.getItem(this.key);
            if (!raw) return null;
            const s = JSON.parse(raw) as RunState;
            return s?.version === 1 && Array.isArray(s.readings) && Array.isArray(s.cuvettes) ? s : null;
        } catch {
            return null;
        }
    }

    private newSeed(): number {
        return Math.floor(Math.random() * 2 ** 31);
    }
}
