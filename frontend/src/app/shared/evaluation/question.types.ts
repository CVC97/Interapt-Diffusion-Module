export interface QuestionOption {
    value: string;
    label: string;
}

export interface ImageOption {
    value: string;
    imageSrc: string;
    label?: string;
    /** Describes the depicted geometry without judging whether it is the solution. */
    alt?: string;
}

export interface AdaptiveAnswerHint {
    message: string;
    conceptId?: string;
    order?: number;
    independent?: boolean;
    /** Connected concepts sharing one paragraph, in explicit reasoning order. */
    paragraphId?: string;
    combinedFeedback?: Record<string, string>;
}

export type AnswerFeedback = Record<string, string | AdaptiveAnswerHint | AdaptiveAnswerHint[]>;

export interface SingleChoiceQuestion {
    questionId: string;
    question: string;
    options: QuestionOption[];
    correctAnswer: string;
    containerId: string;
    successMessage?: string;
    emptySelectionMessage?: string;
    incorrectMessage?: string;
    answerFeedback?: Record<string, string>;
}

export interface MultipleChoiceQuestion {
    questionId: string;
    question: string;
    options: QuestionOption[];
    correctAnswers: string[];
    containerId: string;
    successMessage?: string;
    emptySelectionMessage?: string;
    incompleteMessage?: string;
    incorrectMessage?: string;
    answerFeedback?: AnswerFeedback;
}

export interface ImageChoiceQuestion {
    questionId: string;
    question: string;
    options: ImageOption[];
    correctAnswers: string[];
    containerId: string;
    successMessage?: string;
    emptySelectionMessage?: string;
    incompleteMessage?: string;
    incorrectMessage?: string;
    answerFeedback?: AnswerFeedback;
}

export interface MultipleChoiceImageQuestion {
    questionId: string;
    imageSrc: string;
    imageAlt: string;
    question: string;
    options: QuestionOption[];
    correctAnswers: string[];
    containerId: string;
    successMessage?: string;
    emptySelectionMessage?: string;
    incompleteMessage?: string;
    incorrectMessage?: string;
    answerFeedback?: AnswerFeedback;
}

/**
 * Labelling task ("Beschriften"): a figure with numbered markers 1…n baked into the image;
 * each marker gets one option from a dropdown. Options are plain text (no MathJax inside <option>):
 * symbols as plain letters without arrows or subscripts (e.g. 'Drehimpuls L der Erde'), or no symbol.
 * There may be more options than markers.
 */
export interface LabelingQuestion {
    questionId: string;
    question: string;
    imageSrc: string;
    imageAlt: string;
    options: QuestionOption[];
    /** correctLabels[k] is the option value for marker k + 1 */
    correctLabels: string[];
    /** markerFeedback[k] is shown when marker k + 1 is labelled wrongly: a hint, not the answer */
    markerFeedback: string[];
    containerId: string;
    successMessage?: string;
    incorrectMessage?: string;
}

/** a hint shown when the answer is about `factor` times the reference (a typical slip, e.g. the 4 in √(4Dt)) */
export interface NumericSlipHint {
    factor: number;
    message: string;
}

/**
 * Number question (shared/evaluation/numeric, from the diffusion module): a number field with a unit, checked against a
 * reference with a relative tolerance. The reference may come from the page at run time (the virtual run's D), so it is
 * not part of the definition. German input with a decimal comma is accepted. Tracked as text, like the others.
 */
export interface NumericQuestion {
    questionId: string;
    question: string;
    unit: string;                   // HTML after the field, e.g. '·10<sup>−10</sup> m²/s'
    unitText: string;               // the same as plain text, for the summary and the report
    tolerance: number;              // relative, e.g. 0.12
    correctAnswerText: string;      // what the summary shows as the expected answer (no number: it would be a readout)
    containerId: string;
    successMessage: string;
    incorrectMessage: string;
    slipHints?: NumericSlipHint[];
    noReferenceMessage: string;     // the reference isn't there yet (no data)
}

export type AnyQuestion =
    | SingleChoiceQuestion
    | MultipleChoiceQuestion
    | ImageChoiceQuestion
    | MultipleChoiceImageQuestion
    | LabelingQuestion
    | NumericQuestion;
