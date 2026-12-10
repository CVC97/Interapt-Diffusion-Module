import { LabelingQuestion, MultipleChoiceQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 'p1-setup-1-messgroesse',
    question: 'Was lesen Sie im Versuch bei jeder einzelnen Messung ab?',
    options: [
        { value: 'answer1', label: 'Die Höhe, in der der Farbstoff eine bestimmte, vorher festgelegte Konzentration hat.' },
        { value: 'answer2', label: 'Die Konzentration des Farbstoffs in einer festen Höhe, angezeigt vom Strommesser.' },
        { value: 'answer3', label: 'Die Geschwindigkeit, mit der die Farbgrenze nach unten wandert.' },
        { value: 'answer4', label: 'Den Diffusionskoeffizienten $D$, angezeigt vom Strommesser.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: 'Die Konzentration wird durch den Graufilter festgelegt. Gemessen wird, in welcher Höhe der Lichtstreifen durch Farbstoff genau dieser Konzentration fällt: eine Ortsmessung bei fester Konzentration.',
    incorrectMessage: 'Überlegen Sie, was der Graufilter festlegt und was Sie an der Küvette verstellen.',
    answerFeedback: {
        answer2: 'Der Strommesser dient nur dazu, eine Gleichheit festzustellen: Sein Ausschlag wird nicht in eine Konzentration umgerechnet. Was verstellen Sie, bis er auf null steht?',
        answer3: 'Eine Geschwindigkeit wird nicht abgelesen. Sie notieren zu jeder Ablesung eine Zeit und einen Wert an einer Skala. Was zeigt diese Skala an?',
        answer4: 'Kein Gerät im Aufbau zeigt $D$ an. Der Diffusionskoeffizient ergibt sich erst in der Auswertung aus vielen Ablesungen.',
    },
};

export const question2: LabelingQuestion = {
    questionId: 'p1-setup-2-aufbau-beschriften',
    question: 'Beschriften Sie die nummerierten Bauteile des Aufbaus.',
    imageSrc: 'assets/images/p1_setup/aufbau_beschriften.svg',
    imageAlt: 'Schematischer Versuchsaufbau mit sechs nummerierten Bauteilen entlang des Lichtwegs von der Lampe rechts bis zur Messbrücke links',
    options: [
        { value: 'lens', label: 'Linse' },
        { value: 'cuvette', label: 'Messküvette' },
        { value: 'height', label: 'Höhenverstellung mit Skala' },
        { value: 'filter', label: 'Graufilter' },
        { value: 'pw', label: 'Photowiderstand' },
        { value: 'bridge', label: 'Messbrücke' },
        { value: 'thermo', label: 'Thermometer' },
    ],
    correctLabels: ['lens', 'cuvette', 'height', 'filter', 'pw', 'bridge'],
    markerFeedback: [
        'Bauteil 1 sitzt zwischen Lampe und Küvette und bildet den Spalt ab.',
        'Durch Bauteil 2 fällt der Lichtstreifen; darin liegen die beiden Flüssigkeiten übereinander.',
        'Bauteil 3 trägt eine Skala und lässt sich auf und ab bewegen.',
        'Bauteil 4 steht nur zeitweise im Strahl und schwächt das Licht um einen festen Anteil.',
        'Bauteil 5 empfängt das Licht am Ende des Strahlengangs und ist mit der Schaltung verbunden.',
        'Bauteil 6 enthält den Strommesser, das Potenziometer und einen Widerstand.',
    ],
    containerId: 'question2-container',
    successMessage: 'Der Lichtweg führt von der Lampe über Spalt und Linse durch die Küvette auf den Photowiderstand, der in der Messbrücke sitzt. Der Graufilter kommt nur beim Abgleich in den Strahl.',
};

export const question3: SingleChoiceQuestion = {
    questionId: 'p1-setup-3-graufilter',
    question: 'Wozu dienen die fünf Graufilter, beschriftet mit $c_0/2$ bis $c_0/32$?',
    options: [
        { value: 'answer1', label: 'Mit ihnen stellen Sie die Brücke auf die Lichtstärke ein, die Farbstoff der aufgedruckten Konzentration durchlässt: Sie sind der Vergleichsmaßstab.' },
        { value: 'answer2', label: 'Sie schützen den Photowiderstand vor zu hellem Licht.' },
        { value: 'answer3', label: 'Mit ihnen verdünnen Sie die Methylenblaulösung auf die aufgedruckte Konzentration.' },
        { value: 'answer4', label: 'Sie filtern die Farben heraus, die Methylenblau nicht absorbiert.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question3-container',
    successMessage: 'Ein Filter für $c_0/16$ lässt so viel Licht durch wie Farbstoff der Konzentration $c_0/16$. Die Brücke wird mit dem Filter abgeglichen; zeigt sie später ohne Filter wieder null, fällt der Streifen durch genau diese Konzentration.',
    incorrectMessage: 'Überlegen Sie, warum jeder Filter mit einer Konzentration beschriftet ist.',
    answerFeedback: {
        answer2: 'Dafür bräuchte man einen Filter, nicht fünf verschiedene. Warum trägt jeder Filter eine Konzentration als Aufschrift?',
        answer3: 'Die Filter kommen nicht mit der Lösung in Berührung. Sie stehen im Lichtweg. Was ändern sie dort?',
        answer4: 'Ein Graufilter schwächt alle Farben gleich. Wofür steht die Konzentration auf seiner Fassung?',
    },
};

export const question4: SingleChoiceQuestion = {
    questionId: 'p1-setup-4-stoppuhr',
    question: 'Warum lassen Sie Stoppuhr 1 nach Messung (1) weiterlaufen?',
    options: [
        { value: 'answer1', label: 'Für Messung (4) brauchen Sie die Zeit seit dem Schichten von Küvette 1, denn ihr Farbstoff diffundiert auch beiseitegestellt weiter.' },
        { value: 'answer2', label: 'Damit Sie am Ende wissen, wie lange der ganze Versuch gedauert hat.' },
        { value: 'answer3', label: 'Weil Stoppuhr 2 erst startet, wenn Stoppuhr 1 einen bestimmten Wert erreicht.' },
        { value: 'answer4', label: 'Damit Sie die Zeit für das Abgleichen der Brücke abziehen können.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question4-container',
    successMessage: 'Die Diffusion in Küvette 1 hängt nur von der Zeit seit dem Schichten ab, nicht davon, ob die Küvette gerade gemessen wird. Messung (4) braucht genau diese Zeit, etwa 100 Minuten.',
    incorrectMessage: 'Überlegen Sie, wann Sie Küvette 1 noch einmal messen und welche Zeit Sie dafür brauchen.',
    answerFeedback: {
        answer2: 'Die Gesamtdauer des Versuchs geht nicht in die Auswertung ein. Welche Messung an Küvette 1 kommt noch?',
        answer3: 'Stoppuhr 2 startet beim Schichten von Küvette 2, unabhängig von Stoppuhr 1. Welche Zeit braucht eine spätere Messung an Küvette 1?',
        answer4: 'Abgezogen wird nichts: Für die Diffusion zählt die gesamte Zeit seit dem Schichten. Wann messen Sie Küvette 1 noch einmal?',
    },
};

export const question5: MultipleChoiceQuestion = {
    questionId: 'p1-setup-5-messprogramm',
    question: 'Welche Aussagen über das Messprogramm treffen zu?',
    options: [
        { value: 'answer1', label: 'In Messung (1) und (2) bleibt die Konzentration fest, und Sie verfolgen ihre Höhe über die Zeit.' },
        { value: 'answer2', label: 'In Messung (3) und (4) bleibt die Zeit ungefähr fest, und Sie messen die Höhen verschiedener Konzentrationen.' },
        { value: 'answer3', label: 'Messung (3) wird an Küvette 1 durchgeführt.' },
        { value: 'answer4', label: 'Für Messung (2) wird eine zweite Küvette frisch geschichtet.' },
        { value: 'answer5', label: 'Zwischen den Messungen wird die Küvette jeweils neu befüllt.' },
    ],
    correctAnswers: ['answer1', 'answer2', 'answer4'],
    containerId: 'question5-container',
    successMessage: 'Zwei Arten von Messungen: Bei (1) und (2) halten Sie die Konzentration fest und verfolgen sie in der Zeit, bei (3) und (4) halten Sie (ungefähr) die Zeit fest und messen das Profil. Küvette 2 kommt für (2) und (3) zum Einsatz, Küvette 1 für (1) und (4); keine wird neu befüllt.',
    incompleteMessage: 'Vergleichen Sie Ihre Auswahl mit dem Zeitplan: welche Küvette, welcher Filter, welche Zeit.',
    incorrectMessage: 'Vergleichen Sie Ihre Auswahl mit dem Zeitplan: welche Küvette, welcher Filter, welche Zeit.',
    answerFeedback: {
        answer1: 'Bei Messung (1) bleibt der Filter $c_0/16$ die ganze Zeit eingestellt. Was ändert sich dann von Ablesung zu Ablesung?',
        answer2: 'Bei Messung (3) und (4) wechseln Sie die Filter nacheinander. Was bleibt dabei ungefähr gleich?',
        answer3: 'Sehen Sie im Zeitplan nach, welche Küvette etwa 40 Minuten nach ihrem Start gemessen wird.',
        answer4: 'Messung (2) beginnt, nachdem Küvette 1 beiseitegestellt wurde. Womit wird sie durchgeführt?',
        answer5: 'Würde eine Küvette neu befüllt, finge die Diffusion von vorn an. Was bräuchten Sie dann für Messung (4)?',
    },
};
