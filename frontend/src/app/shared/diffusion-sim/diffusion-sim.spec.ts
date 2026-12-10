import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DiffusionSim } from './diffusion-sim';
import { SimGateService } from '../../core/services/sim-gate';
import { VirtualRunService } from '../../core/services/virtual-run';
import { stubCanvasContext } from '../../../testing/canvas-stub';
import { FILTERS } from './lab-values';
import { nullPosition } from './diffusion-model';

describe('DiffusionSim', () => {
    let fixture: ComponentFixture<DiffusionSim>;

    const create = async (presetId: string) => {
        fixture = TestBed.createComponent(DiffusionSim);
        fixture.componentRef.setInput('presetId', presetId);
        fixture.detectChanges();
        await fixture.whenStable();
        return fixture.componentInstance;
    };
    const checkGate = (c: DiffusionSim) => (c as unknown as { checkGate(): void }).checkGate();
    const gate = () => TestBed.inject(SimGateService);

    beforeEach(async () => {
        sessionStorage.clear();
        localStorage.clear();
        vi.spyOn(window, 'requestAnimationFrame').mockReturnValue(0);    // the test drives the clock
        await TestBed.configureTestingModule({ imports: [DiffusionSim] }).compileComponents();
    });

    afterEach(() => {
        fixture?.destroy();
        vi.restoreAllMocks();
    });

    it('releases the gate when the canvas can\'t be drawn (never block a student on technology)', async () => {
        vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
        const c = await create('p2-walk');
        expect(c.failed()).toBe(true);
        expect(gate().isReached('p2-walk')).toBe(true);
    });

    it('opens p2-walk after 10 simulated minutes, not before', async () => {
        stubCanvasContext();
        const c = await create('p2-walk');
        c.step(5);                                  // 5 s at 60×: 5 min
        checkGate(c);
        expect(gate().isReached('p2-walk')).toBe(false);
        c.step(5.1);
        checkGate(c);
        expect(gate().isReached('p2-walk')).toBe(true);
    });

    it('opens p3-profile after 60 minutes with two levels', async () => {
        stubCanvasContext();
        const c = await create('p3-profile');
        for (const t of [10, 20, 30, 40, 50, 61]) c.setValue('timeMin', t);
        checkGate(c);
        expect(gate().isReached('p3-profile')).toBe(false);
        c.setValue('level', 2);
        for (const t of [70, 75, 80, 85, 90]) c.setValue('timeMin', t);
        checkGate(c);
        expect(gate().isReached('p3-profile')).toBe(true);
    });

    it('opens p4-bridge once the needle was brought to zero for two filters', async () => {
        stubCanvasContext();
        const c = await create('p4-bridge');
        const engine = (c as unknown as { engine: import('./run-engine').RunEngine }).engine;
        const findNull = () => nullPosition(h => { engine.state.h = h; return engine.needle(); }, 20, 32);
        for (const i of [0, 3]) {
            c.setValue('filter', i);
            c.setValue('height', findNull());
            expect(engine.state.filter).toBe(FILTERS[i]);
            checkGate(c);
        }
        expect(gate().isReached('p4-bridge')).toBe(true);
    });

    it('runs the lab\'s procedure on p6: records into the student\'s run, fills cuvette 2 on the first switch', async () => {
        stubCanvasContext();
        const c = await create('p6-run-1');
        const run = TestBed.inject(VirtualRunService);
        expect(c.paused()).toBe(true);              // the clock starts once the student has read the task
        const record = c.config.controls.find(x => x.kind === 'button' && x.action === 'record')!;
        const swap = c.config.controls.find(x => x.kind === 'button' && x.action === 'switchCuvette')!;
        for (let i = 0; i < 8; i++) { c.step(1.5); c.onButton(record); }
        c.setValue('filter', 4);
        c.onButton(swap);
        expect(run.state.inBeam).toBe(2);
        expect(run.run.stopwatch(2)).toBe(0);
        for (let i = 0; i < 8; i++) { c.step(1.5); c.onButton(record); }
        expect(run.readings(1)).toHaveLength(8);
        expect(run.readings(2).every(r => r.cuvette === 2 && r.filter === 1 / 32)).toBe(true);
        checkGate(c);
        expect(gate().isReached('p6-run-1')).toBe(true);
        expect(c.resettable).toBe(false);           // the run can't be reset from the panel
    });

    it('shows the profile view only while its switch is on', async () => {
        stubCanvasContext();
        const c = await create('p6-free');
        expect(c.views).not.toContain('profile');
        c.onSwitch('profile', { target: { checked: true } } as unknown as Event);
        expect(c.views).toContain('profile');
    });
});
