import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { VirtualRunService } from './virtual-run';
import { Session } from './session';
import { STORAGE_PREFIX } from './storage-prefix';

describe('VirtualRunService', () => {
    const create = () => {
        TestBed.resetTestingModule();
        return TestBed.inject(VirtualRunService);
    };

    beforeEach(() => localStorage.clear());
    afterEach(() => localStorage.clear());

    it('keeps the run per student across a reload', () => {
        const run = create();
        run.advance(120);
        run.setHeight(25);
        run.record(1);
        const seed = run.state.seed;

        const again = create();                         // a new app instance, same browser
        expect(again.state.seed).toBe(seed);
        expect(again.state.labTime).toBe(120);
        expect(again.readings(1)).toHaveLength(1);
        expect(Object.keys(localStorage).some(k => k.startsWith(STORAGE_PREFIX + 'virtual-run_'))).toBe(true);
    });

    it('gives another student on the same computer a run of their own', () => {
        const run = create();
        run.record(1);
        const session = TestBed.inject(Session) as unknown as { _sessionId: { set(v: string): void } };
        session._sessionId.set('someone_else');
        expect(run.readings()).toEqual([]);
    });

    it('starts over with a new run on restart', () => {
        const run = create();
        run.advance(60);
        run.record(1);
        run.restart();
        expect(run.state.labTime).toBe(0);
        expect(run.readings()).toEqual([]);
    });

    it('assigns readings to measurements (1)–(4) by sub-page and cuvette', () => {
        expect(VirtualRunService.measurementFor(1, 1)).toBe(1);
        expect(VirtualRunService.measurementFor(1, 2)).toBe(2);
        expect(VirtualRunService.measurementFor(2, 2)).toBe(3);
        expect(VirtualRunService.measurementFor(2, 1)).toBe(4);
    });
});
