import { Component, computed } from '@angular/core';
import { VirtualRunService } from '../../../../core/services/virtual-run';
import { PointsPlot, PlotSeries } from '../../../../shared/points-plot/points-plot';
import { parseGermanNumber } from '../../../../shared/evaluation/numeric/numeric';
import { CuvetteNo } from '../../../../shared/diffusion-sim/run-engine';



// Auswerten (p6 3/4): the student's own readings plotted, points only: the profiles (3) and (4) against the scale
// reading, then x² against t for (1) and (2) with the interface the student chose as x = 0. No fit, no slope, no D
// (design_notes.md, section 2: never spoil the Auswertung); no theory curve either (that comparison is Auswertung 3).
@Component({
    selector: 'app-run-analysis',
    standalone: true,
    imports: [PointsPlot],
    templateUrl: './run-analysis.html',
    styleUrl: './run-analysis.css',
})
export class RunAnalysis {
    constructor(public run: VirtualRunService) {}

    readonly profiles = computed<PlotSeries[]>(() => [
        { label: 'Messung (3), Küvette 2', marker: 'circle', points: this.run.readings(3).map(r => [r.h, r.filter]) },
        { label: 'Messung (4), Küvette 1', marker: 'square', points: this.run.readings(4).map(r => [r.h, r.filter]) },
    ]);

    readonly squares = computed<PlotSeries[]>(() => {
        const series: PlotSeries[] = [];
        const z1 = this.run.zero(1), z2 = this.run.zero(2);
        if (z1 !== null) series.push({ label: 'Messung (1), c₀/16', marker: 'circle', points: this.run.readings(1).map(r => [r.t, (r.h - z1) ** 2]) });
        if (z2 !== null) series.push({ label: 'Messung (2), c₀/32', marker: 'triangle', points: this.run.readings(2).map(r => [r.t, (r.h - z2) ** 2]) });
        return series;
    });

    zeroText(cuvette: CuvetteNo): string {
        const z = this.run.zero(cuvette);
        return z === null ? '' : z.toFixed(2).replace('.', ',');
    }

    onZero(cuvette: CuvetteNo, event: Event) {
        const raw = (event.target as HTMLInputElement).value;
        this.run.setZero(cuvette, raw.trim() ? parseGermanNumber(raw) : null);
    }
}
