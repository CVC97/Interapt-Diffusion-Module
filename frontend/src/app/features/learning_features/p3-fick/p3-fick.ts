import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { DiffusionSim } from '../../../shared/diffusion-sim/diffusion-sim';
import { LearningPage } from '../learning-page';
import * as content from './p3-fick-content';
import * as questions from './p3-fick-questions';

@Component({
    selector: 'app-p3-fick',
    imports: [QuestionBlock, DiffusionSim],
    templateUrl: './p3-fick.html',
    styleUrl: '../learning-page.css',
})
export class P3Fick extends LearningPage {
    readonly moduleId = 'p3-fick-module';
    readonly pageCount = 4;
    readonly back = { route: '/learning/p2-random-walk', page: '3', label: 'Zurück zum Teilchenbild' };
    readonly forward = { route: '/learning/p4-bridge', label: 'Weiter zum Messprinzip' };
    override readonly effortUnit = 'p3-fick';
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;
}
