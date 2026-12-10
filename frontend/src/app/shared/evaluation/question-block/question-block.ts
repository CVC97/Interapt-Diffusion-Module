import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SingleChoice } from '../single-choice/single-choice';
import { MultipleChoice } from '../multiple-choice/multiple-choice';
import { Labeling } from '../labeling/labeling';
import { Numeric } from '../numeric/numeric';
import { AnyQuestion, LabelingQuestion, MultipleChoiceQuestion, NumericQuestion, SingleChoiceQuestion } from '../question.types';



// One learning question from its definition: picks the component by the definition's shape, so a page's template
// needs one line per question. [questionId] is bound explicitly, so the question checks (learning-question-feedback.spec)
// find every question in the templates.
@Component({
    selector: 'app-question',
    standalone: true,
    imports: [SingleChoice, MultipleChoice, Labeling, Numeric],
    templateUrl: './question-block.html',
})
export class QuestionBlock {
    @Input({ required: true }) questionId!: string;
    @Input({ required: true }) def!: AnyQuestion;
    @Input() reference: number | null = null;       // number questions: the value to check against
    @Output() answered = new EventEmitter<boolean>();

    get single(): SingleChoiceQuestion | null { return 'correctAnswer' in this.def ? this.def : null; }
    get multiple(): MultipleChoiceQuestion | null {
        return 'correctAnswers' in this.def && !('imageSrc' in this.def) ? this.def as MultipleChoiceQuestion : null;
    }
    get labeling(): LabelingQuestion | null { return 'correctLabels' in this.def ? this.def : null; }
    get numeric(): NumericQuestion | null { return 'tolerance' in this.def ? this.def : null; }
}
