import { MultipleChoiceQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 'p5-measurement-1-reihenfolge',
    question: 'Warum gleichen Sie die Brücke auf $c_0/32$ ab, bevor Sie Küvette 2 schichten, und nicht danach?',
    options: [
        { value: 'answer1', label: 'Ab dem Schichten läuft die Diffusion. Ein Abgleich danach kostet die ersten Minuten, in denen die Zone am schnellsten wandert.' },
        { value: 'answer2', label: 'Solange eine Küvette in der Halterung steht, passt kein Filter in den Strahl.' },
        { value: 'answer3', label: 'Stoppuhr 2 lässt sich sonst nicht starten.' },
        { value: 'answer4', label: 'Damit Küvette 1 in der Zwischenzeit zur Ruhe kommt.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: 'Die Zone wandert mit $\\sqrt{t}$, am Anfang also am schnellsten. Ist die Brücke schon abgeglichen, können Sie sofort nach dem Schichten messen.',
    incorrectMessage: 'Überlegen Sie, wann die Diffusion in Küvette 2 beginnt und wie schnell die Zone am Anfang wandert.',
    answerFeedback: {
        answer2: 'Mit der Halterung hat die Reihenfolge nichts zu tun. Wann beginnt in Küvette 2 die Diffusion, und was verpassen Sie, wenn Sie danach noch abgleichen?',
        answer3: 'Stoppuhr 2 startet beim Schichten, unabhängig vom Abgleich. Was geschieht in Küvette 2, während Sie abgleichen?',
        answer4: 'Küvette 1 diffundiert ohnehin weiter, wo sie steht. Was geschieht in Küvette 2, sobald sie geschichtet ist?',
    },
};

export const question2: MultipleChoiceQuestion = {
    questionId: 'p5-measurement-2-umgang',
    question: 'Worauf achten Sie beim Umgang mit den Küvetten?',
    options: [
        { value: 'answer1', label: 'Langsam und vorsichtig schichten, damit sich die Flüssigkeiten nicht verwirbeln.' },
        { value: 'answer2', label: 'Die beiseitegestellte Küvette nicht anstoßen oder kippen.' },
        { value: 'answer3', label: 'Erschütterungen und Erwärmung vermeiden, weil Strömungen den Farbstoff zusätzlich transportieren.' },
        { value: 'answer4', label: 'Die Küvette zwischendurch vorsichtig schwenken, damit die Diffusion gleichmäßig abläuft.' },
        { value: 'answer5', label: 'Die Stoppuhr erst starten, wenn die Küvette im Strahl steht und der Zeiger null zeigt.' },
    ],
    correctAnswers: ['answer1', 'answer2', 'answer3'],
    containerId: 'question2-container',
    successMessage: 'Gemessen werden soll reine Diffusion. Jede Strömung, durch Schichten, Stoßen, Schwenken oder Erwärmen, transportiert Farbstoff viel schneller und verfälscht das Profil. Die Uhr startet beim Schichten, denn ab dann diffundiert der Farbstoff.',
    incompleteMessage: 'Fragen Sie bei jeder Aussage: Bleibt die Bewegung des Farbstoffs dabei reine Diffusion, und stimmt die gemessene Zeit?',
    incorrectMessage: 'Fragen Sie bei jeder Aussage: Bleibt die Bewegung des Farbstoffs dabei reine Diffusion, und stimmt die gemessene Zeit?',
    answerFeedback: {
        answer1: 'Was geschieht an der Grenze, wenn die Lösung schnell hineingegossen wird?',
        answer2: 'Was löst ein Stoß in einer Flüssigkeit aus, und wie wirkt das auf ein feines Profil von wenigen Millimetern?',
        answer3: 'Eine warme Hand erwärmt die Lösung an einer Seite. Was kann dadurch in der Küvette in Gang kommen?',
        answer4: 'Schwenken mischt. Wäre das, was Sie danach messen, noch Diffusion?',
        answer5: 'Ab wann diffundiert der Farbstoff? Welche Zeit muss die Stoppuhr also messen?',
    },
};

export const question3: SingleChoiceQuestion = {
    questionId: 'p5-measurement-3-ablesen',
    question: 'Während Messung (1) steht der Zeiger nach einer halben Minute nicht mehr auf null. Was tun Sie?',
    options: [
        { value: 'answer1', label: 'Die Küvette nachstellen, bis der Zeiger wieder null zeigt, dann Zeit und Höhe notieren.' },
        { value: 'answer2', label: 'Das Potenziometer nachstellen, bis der Zeiger wieder null zeigt.' },
        { value: 'answer3', label: 'Den Ausschlag notieren und später in eine Konzentration umrechnen.' },
        { value: 'answer4', label: 'Zum nächsten Graufilter wechseln.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question3-container',
    successMessage: 'Die Zone $c_0/16$ ist weitergewandert. Sie folgen ihr mit der Küvette; die Brücke bleibt auf $c_0/16$ abgeglichen.',
    incorrectMessage: 'Überlegen Sie, warum der Zeiger von null abweicht und was in Messung (1) fest bleibt.',
    answerFeedback: {
        answer2: 'Dann wäre die Brücke auf eine andere Lichtstärke abgeglichen, also auf eine andere Konzentration. Was soll in Messung (1) fest bleiben?',
        answer3: 'Der Ausschlag wird nicht umgerechnet. Was wird bei der Nullmethode verstellt, und was wird notiert?',
        answer4: 'In Messung (1) bleibt der Filter $c_0/16$. Warum weicht der Zeiger ab, und wie folgen Sie der Zone?',
    },
};

export const question4: SingleChoiceQuestion = {
    questionId: 'p5-measurement-4-auf-ab',
    question: 'Warum messen Sie die Profilreihe einmal mit abnehmender und einmal mit zunehmender Konzentration?',
    options: [
        { value: 'answer1', label: 'Während der Reihe diffundiert der Farbstoff weiter. Wird jedes Niveau einmal früh und einmal spät gemessen, sehen Sie diesen Einfluss und können ihn ausgleichen.' },
        { value: 'answer2', label: 'Der Photowiderstand muss sich nach jeder großen Änderung der Lichtstärke erst langsam anpassen.' },
        { value: 'answer3', label: 'Die Graufilter passen nur in dieser Reihenfolge in die Halterung.' },
        { value: 'answer4', label: 'Nur um mehr Werte für die Statistik zu haben; die Reihenfolge ist dabei gleichgültig.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question4-container',
    successMessage: 'Ein Profil gehört eigentlich zu einem Zeitpunkt, die Reihe dauert aber Minuten. Mit einer Hin- und einer Rückreihe wird jedes Niveau einmal früh und einmal spät gemessen.',
    incorrectMessage: 'Überlegen Sie, was während der Minuten geschieht, die die Reihe dauert.',
    answerFeedback: {
        answer2: 'Das ist nicht der Grund. Was geschieht mit dem Profil in der Küvette, während Sie die fünf Filter durchgehen?',
        answer3: 'Die Filter lassen sich einzeln wechseln. Was ändert sich in der Küvette während der Reihe?',
        answer4: 'Mehr Werte helfen, aber die Reihenfolge ist hier gewählt. Was unterscheidet ein Niveau, das am Anfang der Reihe gemessen wird, von einem am Ende?',
    },
};

export const question5: SingleChoiceQuestion = {
    questionId: 'p5-measurement-5-messzeit',
    question: 'Warum notieren Sie Beginn und Ende der Profilreihe?',
    options: [
        { value: 'answer1', label: 'Das gemessene Profil gehört zu keinem festen Zeitpunkt. Mit der Dauer der Reihe können Sie abschätzen, wie stark sich das auswirkt.' },
        { value: 'answer2', label: 'Für die Abrechnung der Laborzeit.' },
        { value: 'answer3', label: 'Damit Sie die Stoppuhr danach zurücksetzen können.' },
        { value: 'answer4', label: 'Weil $D$ aus der Dauer der Reihe berechnet wird.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question5-container',
    successMessage: 'Die Auswertung vergleicht das Profil mit Gl. 8.9 bei einer Zeit $t$. Wie gut diese Annahme ist, hängt davon ab, wie lange die Reihe gedauert hat.',
    incorrectMessage: 'Überlegen Sie, welche Zeit $t$ Sie in der Auswertung für ein Profil einsetzen.',
    answerFeedback: {
        answer2: 'Die Zeit geht in die Physik ein, nicht in eine Abrechnung. Welche Zeit gehört zu einem Profil?',
        answer3: 'Die Stoppuhren werden nie zurückgesetzt. Welche Zeit $t$ setzen Sie für ein Profil ein?',
        answer4: '$D$ kommt aus den Steigungen von Messung (1) und (2). Wofür brauchen Sie dann die Dauer der Profilreihe?',
    },
};
