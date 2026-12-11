import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { LearningPage } from '../learning-page';
import * as content from './p5-measurement-content';
import * as questions from './p5-measurement-questions';

// Die Messung (4/5)–(5/5): the lab's procedure, not rated (only the numbered chapters are). Page 2 offers the optional
// virtual run; the way on is the Abschluss.
@Component({
    selector: 'app-p5-measurement',
    imports: [QuestionBlock],
    templateUrl: './p5-measurement.html',
    styleUrl: '../learning-page.css',
})
export class P5Measurement extends LearningPage {
    readonly moduleId = 'p5-measurement-module';
    readonly pageCount = 2;
    readonly back = { route: '/learning/p4-bridge', page: '3', label: 'Zurück' };
    readonly forward = { route: '/target/tar-diffusion', page: '1', label: 'Weiter zum Abschluss' };
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;

    openVirtualRun() {
        this.go({ route: '/learning/p6-virtual-run', page: '1', label: 'Zum virtuellen Versuch' });
    }
}
