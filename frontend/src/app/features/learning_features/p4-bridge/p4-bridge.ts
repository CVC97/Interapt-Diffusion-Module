import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { DiffusionSim } from '../../../shared/diffusion-sim/diffusion-sim';
import { LearningPage } from '../learning-page';
import * as content from './p4-bridge-content';
import * as questions from './p4-bridge-questions';

@Component({
    selector: 'app-p4-bridge',
    imports: [QuestionBlock, DiffusionSim],
    templateUrl: './p4-bridge.html',
    styleUrl: '../learning-page.css',
})
export class P4Bridge extends LearningPage {
    readonly moduleId = 'p4-bridge-module';
    readonly pageCount = 3;
    readonly back = { route: '/learning/p3-fick', page: '4', label: 'Zurück zu den Fickschen Gesetzen' };
    readonly forward = { route: '/learning/p5-measurement', label: 'Weiter zur Messstrategie' };
    override readonly effortUnit = 'p4-bridge';
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;
}
