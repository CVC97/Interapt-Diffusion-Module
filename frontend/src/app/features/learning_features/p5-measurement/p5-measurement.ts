import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { LearningPage } from '../learning-page';
import * as content from './p5-measurement-content';
import * as questions from './p5-measurement-questions';

// Messstrategie: a guide to the lab's procedure, not rated (as in both other modules)
@Component({
    selector: 'app-p5-measurement',
    imports: [QuestionBlock],
    templateUrl: './p5-measurement.html',
    styleUrl: '../learning-page.css',
})
export class P5Measurement extends LearningPage {
    readonly moduleId = 'p5-measurement-module';
    readonly pageCount = 2;
    readonly back = { route: '/learning/p4-bridge', page: '3', label: 'Zurück zum Messprinzip' };
    readonly forward = { route: '/learning/p6-virtual-run', label: 'Weiter zum virtuellen Versuch' };
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;
}
