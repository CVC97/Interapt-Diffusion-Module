import { NumericQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 'p6-virtual-run-1-dauer',
    question: 'Innerhalb einer Ihrer Profilreihen unterscheiden sich die Zeiten auf der Stoppuhr um mehrere Minuten. Woher kommt das vor allem?',
    options: [
        { value: 'answer1', label: 'Jeder Filterwechsel mit neuem Abgleich kostet Zeit, dazu das Suchen der Nullstellung.' },
        { value: 'answer2', label: 'Der Zeitraffer lässt die Stoppuhr schneller laufen als die Diffusion.' },
        { value: 'answer3', label: 'Die Küvette wurde zu spät geschichtet.' },
        { value: 'answer4', label: 'Die Simulation verfälscht die Zeiten absichtlich.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: 'Zehn Nullstellungen mit neun Filterwechseln dauern auch im Labor einige Minuten. Das Profil wandert währenddessen weiter.',
    incorrectMessage: 'Sehen Sie sich in der Tabelle an, wie die Zeiten von Messwert zu Messwert wachsen.',
    answerFeedback: {
        answer2: 'Der Zeitraffer beschleunigt Stoppuhr und Diffusion gleichermaßen. Was kostet zwischen zwei Messwerten der Reihe Zeit?',
        answer3: 'Der Zeitpunkt des Schichtens verschiebt alle Zeiten gleich. Woher kommen die Unterschiede innerhalb der Reihe?',
        answer4: 'Die Stoppuhr zeigt die Zeit seit dem Schichten. Was haben Sie zwischen zwei Messwerten getan?',
    },
};

export const question2: NumericQuestion = {
    questionId: 'p6-virtual-run-2-d',
    question: 'Welchen Diffusionskoeffizienten $D$ ergeben Ihre Messungen (1) und (2)? Geben Sie $D$ in Einheiten von $10^{-10}\\,\\mathrm{m^2/s}$ an.',
    unit: '· 10<sup>−10</sup> m²/s',
    unitText: '· 10⁻¹⁰ m²/s',
    tolerance: 0.12,
    correctAnswerText: 'D aus Ihren eigenen Messwerten, auf ±12 % genau',
    containerId: 'question2-container',
    successMessage: 'Ihr Wert stimmt auf ±12 % mit dem Wert überein, mit dem die Simulation gerechnet hat. Genauso bestimmen Sie $D$ aus Ihren Labordaten, dort zusammen mit seinem Fehler.',
    incorrectMessage: 'Ihr Wert weicht um mehr als 12 % von dem Wert ab, mit dem die Simulation gerechnet hat. Prüfen Sie die Schritte: der Abstand $x$ von der Grenzfläche, die Steigung von $x^2$ gegen $t$, der Wert $y$ für das Niveau, $D = m/(4y^2)$ und die Einheiten.',
    slipHints: [
        { factor: 4, message: 'Ihr Wert ist etwa viermal zu groß. Prüfen Sie den Faktor 4 in $x^2 = 4y^2Dt$.' },
        { factor: 0.25, message: 'Ihr Wert ist etwa ein Viertel des erwarteten. Prüfen Sie, ob Sie durch $4y^2$ geteilt haben, und nicht zweimal durch 4.' },
        { factor: 60, message: 'Ihr Wert ist etwa 60-mal zu groß. Prüfen Sie, ob die Zeit in Sekunden eingeht.' },
        { factor: 1 / 60, message: 'Ihr Wert ist etwa 60-mal zu klein. Prüfen Sie die Umrechnung zwischen Minuten und Sekunden.' },
        { factor: 100, message: 'Ihr Wert ist etwa 100-mal zu groß. Prüfen Sie die Umrechnung von $\\mathrm{mm^2}$ in $\\mathrm{m^2}$ und die Zehnerpotenz der Antwort.' },
        { factor: 0.01, message: 'Ihr Wert ist etwa 100-mal zu klein. Prüfen Sie die Umrechnung von $\\mathrm{mm^2}$ in $\\mathrm{m^2}$ und die Zehnerpotenz der Antwort.' },
    ],
    noReferenceMessage: 'Notieren Sie zuerst im virtuellen Versuch mindestens drei Messwerte in Messung (1) und in Messung (2).',
};
