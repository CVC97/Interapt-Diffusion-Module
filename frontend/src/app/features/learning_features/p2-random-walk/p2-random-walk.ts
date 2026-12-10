import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { DiffusionSim } from '../../../shared/diffusion-sim/diffusion-sim';
import { LearningPage } from '../learning-page';
import * as content from './p2-random-walk-content';
import * as questions from './p2-random-walk-questions';

@Component({
    selector: 'app-p2-random-walk',
    imports: [QuestionBlock, DiffusionSim],
    templateUrl: './p2-random-walk.html',
    styleUrl: '../learning-page.css',
})
export class P2RandomWalk extends LearningPage {
    readonly moduleId = 'p2-random-walk-module';
    readonly pageCount = 3;
    readonly back = { route: '/learning/p1-setup', page: '3', label: 'Zurück zum Versuchsaufbau' };
    readonly forward = { route: '/learning/p3-fick', label: 'Weiter zu den Fickschen Gesetzen' };
    override readonly effortUnit = 'p2-random-walk';
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;

    /** the embed whose gate releases this sub-page's "Weiter" */
    readonly embeds = ['p2-walk', 'p2-flow', 'p2-spread'];
}
