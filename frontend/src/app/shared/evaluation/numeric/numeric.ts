import { Component, EventEmitter, Inject, Input, OnChanges, OnInit, Output, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ResultsTracking } from '../../../core/services/results-tracking';
import { isSolutionsMode } from '../../../core/services/report-mode';
import { NumericSlipHint } from '../question.types';
import { canRestoreAnswer, questionRevision } from '../question-revision';



declare global {
    interface Window { MathJax: any; }
}

/** '3,2', '3.2', ' 3,20 ', '+3,2' → 3.2; '1.234,5' → 1234.5; anything else → null */
export function parseGermanNumber(raw: string): number | null {
    let s = raw.trim().replace(/\s/g, '').replace(/^\+/, '').replace('−', '-');
    if (!s) return null;
    if (s.includes(',')) s = s.replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.');
    if (!/^-?(\d+\.?\d*|\.\d+)(e-?\d+)?$/i.test(s)) return null;
    const v = Number(s);
    return Number.isFinite(v) ? v : null;
}

export type NumericVerdict = 'empty' | 'invalid' | 'correct' | 'incorrect';

export function judgeNumber(value: number | null, reference: number, tolerance: number): NumericVerdict {
    if (value === null) return 'invalid';
    return Math.abs(value - reference) <= tolerance * Math.abs(reference) ? 'correct' : 'incorrect';
}

/** the slip hint whose factor the answer is closest to (within 15 %), if any */
export function slipHint(value: number, reference: number, hints: NumericSlipHint[] | undefined): string | null {
    if (!hints || !reference || !value) return null;
    const ratio = value / reference;
    let best: NumericSlipHint | null = null;
    for (const h of hints) {
        const off = Math.abs(ratio / h.factor - 1);
        if (off < 0.15 && (!best || off < Math.abs(ratio / best.factor - 1))) best = h;
    }
    return best?.message ?? null;
}



// A retryable number question: a field, a unit, a reference with a relative tolerance. The reference comes from the
// page (here the virtual run's D); without one the question can't be answered yet and says why.
@Component({
    selector: 'app-numeric',
    standalone: true,
    templateUrl: './numeric.html',
    styleUrl: './numeric.css',
})
export class Numeric implements OnInit, OnChanges {
    @Input() questionId!: string;
    @Input() question!: string;
    @Input() unit!: string;
    @Input() unitText!: string;
    @Input() tolerance!: number;
    @Input() reference: number | null = null;
    @Input() correctAnswerText!: string;
    @Input() containerId!: string;
    @Input() successMessage!: string;
    @Input() incorrectMessage!: string;
    @Input() slipHints?: NumericSlipHint[];
    @Input() noReferenceMessage!: string;

    @Output() onAnswerEvaluated = new EventEmitter<boolean>();

    value = '';
    showResult = false;
    isCorrect = false;
    resultMessage: SafeHtml = '';
    hasRevisedQuestion = false;

    constructor(
        private sanitizer: DomSanitizer,
        private trackingService: ResultsTracking,
        @Inject(PLATFORM_ID) private platformId: Object,
    ) {}

    ngOnInit() {
        if (isSolutionsMode()) {
            this.isCorrect = true;
            this.showResult = true;
            this.resultMessage = this.sanitizer.bypassSecurityTrustHtml(this.successMessage);
            this.onAnswerEvaluated.emit(true);
            return;
        }
        this.restorePreviousAnswer();
    }

    ngOnChanges() {
        // a reference that arrives later (the run's data) re-judges a restored answer
        if (this.showResult && !this.isCorrect && this.value && this.reference !== null) this.show(this.judge());
    }

    private get revision(): string {
        return questionRevision(this.question, [{ value: 'unit', label: this.unitText }]);
    }

    private restorePreviousAnswer() {
        const previous = this.trackingService.getQuestionResult(this.questionId);
        if (!previous) return;
        if (!canRestoreAnswer(previous, this.question, [{ value: 'unit', label: this.unitText }])) {
            this.hasRevisedQuestion = true;
            return;
        }
        this.value = previous.selectedAnswers[0] ?? '';
        this.isCorrect = previous.isCorrect;
        this.showResult = true;
        this.resultMessage = this.sanitizer.bypassSecurityTrustHtml(this.isCorrect ? this.successMessage : this.incorrectMessage);
        this.renderMath();
        this.onAnswerEvaluated.emit(this.isCorrect);
    }

    onInput(event: Event) {
        if (this.isCorrect) return;
        this.value = (event.target as HTMLInputElement).value;
        this.showResult = false;
    }

    private judge(): NumericVerdict {
        if (!this.value.trim()) return 'empty';
        return judgeNumber(parseGermanNumber(this.value), this.reference!, this.tolerance);
    }

    evaluateAnswer() {
        if (this.isCorrect) return;
        this.hasRevisedQuestion = false;
        if (this.reference === null) {
            this.showResult = true;
            this.resultMessage = this.sanitizer.bypassSecurityTrustHtml(this.noReferenceMessage);
            return;
        }
        const verdict = this.judge();
        if (verdict === 'empty' || verdict === 'invalid') {
            this.show(verdict);
            return;
        }
        this.isCorrect = verdict === 'correct';
        const text = `${this.value.trim()} ${this.unitText}`;
        this.trackingService.trackQuestionResult(this.questionId, this.isCorrect, [this.value.trim()], ['tolerance'], {
            questionText: this.question,
            questionRevision: this.revision,
            selectedAnswerTexts: [text],
            correctAnswerTexts: [this.correctAnswerText],
        });
        this.show(verdict);
        this.onAnswerEvaluated.emit(this.isCorrect);
    }

    private show(verdict: NumericVerdict) {
        this.showResult = true;
        let message: string;
        if (verdict === 'empty') message = 'Bitte geben Sie eine Zahl ein.';
        else if (verdict === 'invalid') message = 'Bitte geben Sie nur eine Zahl ein, zum Beispiel 3,5 (ohne Einheit und ohne Zehnerpotenz).';
        else if (verdict === 'correct') message = this.successMessage;
        else {
            const slip = slipHint(parseGermanNumber(this.value)!, this.reference!, this.slipHints);
            message = slip ? `${this.incorrectMessage}<br><br>${slip}` : this.incorrectMessage;
        }
        this.isCorrect = verdict === 'correct';
        this.resultMessage = this.sanitizer.bypassSecurityTrustHtml(message);
        this.renderMath();
    }

    private renderMath() {
        if (!isPlatformBrowser(this.platformId)) return;
        setTimeout(() => {
            const el = document.querySelector(`.${this.containerId} .evaluation-result`);
            if (el && window.MathJax?.typesetPromise) window.MathJax.typesetPromise([el]).catch(() => undefined);
        }, 100);
    }
}
