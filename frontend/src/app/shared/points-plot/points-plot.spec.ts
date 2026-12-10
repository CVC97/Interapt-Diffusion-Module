import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { PointsPlot, niceAxis } from './points-plot';

describe('PointsPlot', () => {
    it('picks nice axes from zero', () => {
        expect(niceAxis(0, 7.3)).toEqual({ lo: 0, hi: 8, step: 2 });
        expect(niceAxis(0, 1800)).toEqual({ lo: 0, hi: 2000, step: 500 });
        expect(niceAxis(-0.4, 3).lo).toBeLessThan(0);
        expect(niceAxis(21.3, 27.9, 5, false)).toEqual({ lo: 20, hi: 28, step: 2 });     // the data's range, not from 0
    });

    it('draws points only: no line through them', async () => {
        await TestBed.configureTestingModule({ imports: [PointsPlot] }).compileComponents();
        const fixture = TestBed.createComponent(PointsPlot);
        fixture.componentRef.setInput('series', [{ points: [[1, 1], [2, 4], [3, 9]], marker: 'circle', label: 'a' }]);
        fixture.detectChanges();
        const svg: SVGElement = fixture.nativeElement.querySelector('svg');
        expect(svg.querySelectorAll('circle.pp-point').length).toBe(3);
        expect(svg.querySelectorAll('polyline, path:not(.pp-point)').length).toBe(0);
    });
});
