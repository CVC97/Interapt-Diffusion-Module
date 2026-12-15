import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { LearningPage } from '../learning-page';
import * as content from './p1-setup-content';
import * as questions from './p1-setup-questions';

@Component({
    selector: 'app-p1-setup',
    imports: [QuestionBlock],
    templateUrl: './p1-setup.html',
    styleUrl: '../learning-page.css',
})
export class P1Setup extends LearningPage {
    readonly moduleId = 'p1-setup-module';
    readonly pageCount = 3;
    readonly back = null;
    readonly forward = { route: '/learning/p2-random-walk', label: 'Weiter zum Teilchenmodell' };
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;
}
