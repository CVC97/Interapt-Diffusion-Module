import { Component, inject } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { DiffusionSim } from '../../../shared/diffusion-sim/diffusion-sim';
import { RunTable } from '../../../shared/run-table/run-table';
import { VirtualRunService } from '../../../core/services/virtual-run';
import { LearningPage } from '../learning-page';
import { RunAnalysis } from './run-analysis/run-analysis';
import * as content from './p6-virtual-run-content';
import * as questions from './p6-virtual-run-questions';

// The virtual run (design_notes.md, section 4): the lab's procedure on simulated data, the student's own analysis,
// and the free simulation. Optional, off the line (Carlo, 2026-12-11): reached from Die Messung (5/5) and the Abschluss.
// Rated as one unit when taken (decision D4).
@Component({
    selector: 'app-p6-virtual-run',
    imports: [QuestionBlock, DiffusionSim, RunTable, RunAnalysis],
    templateUrl: './p6-virtual-run.html',
    styleUrl: '../learning-page.css',
})
export class P6VirtualRun extends LearningPage {
    readonly moduleId = 'p6-virtual-run-module';
    readonly pageCount = 4;
    readonly back = { route: '/learning/p5-measurement', page: '2', label: 'Zurück zur Messung' };
    readonly forward = { route: '/target/tar-diffusion', page: '1', label: 'Weiter zum Abschluss' };
    override readonly effortUnit = 'p6-virtual-run';
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;
    readonly run = inject(VirtualRunService);
}
