import { MultipleChoiceQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 'p4-bridge-1-absorption',
    question: 'Der Lichtstreifen fällt einmal durch eine Stelle mit $c = c_0/4$ und einmal durch eine mit $c = c_0/16$. Wo kommt mehr Licht am Photowiderstand an?',
    options: [
        { value: 'answer1', label: 'Bei $c_0/16$.' },
        { value: 'answer2', label: 'Bei $c_0/4$.' },
        { value: 'answer3', label: 'Bei beiden gleich viel, denn der Farbstoff färbt das Licht nur.' },
        { value: 'answer4', label: 'Das hängt nur von der Einstellung des Potenziometers ab.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: 'Weniger Farbstoff absorbiert weniger Licht. Bei $c_0/16$ kommt mehr an als bei $c_0/4$.',
    incorrectMessage: 'Überlegen Sie, was der Farbstoff mit dem Licht macht.',
    answerFeedback: {
        answer2: 'Bei $c_0/4$ ist viermal so viel Farbstoff im Strahl wie bei $c_0/16$. Was macht der Farbstoff mit dem Licht?',
        answer3: 'Methylenblau absorbiert einen Teil des Lichts, das Licht wird dadurch schwächer. Wo ist mehr Farbstoff im Weg?',
        answer4: 'Das Potenziometer sitzt in der Schaltung, nicht im Lichtweg. Was bestimmt, wie viel Licht ankommt?',
    },
};

export const question2: SingleChoiceQuestion = {
    questionId: 'p4-bridge-2-filter',
    question: 'Sie haben die Brücke mit dem Filter $c_0/8$ abgeglichen und den Filter wieder entfernt. Wann zeigt der Strommesser beim Verschieben der Küvette wieder null?',
    options: [
        { value: 'answer1', label: 'Wenn der Lichtstreifen durch Farbstoff der Konzentration $c_0/8$ fällt.' },
        { value: 'answer2', label: 'Wenn genau ein Achtel des Lichts den Photowiderstand erreicht.' },
        { value: 'answer3', label: 'Wenn der Lichtstreifen genau an der ursprünglichen Grenzfläche liegt.' },
        { value: 'answer4', label: 'Wenn der Photowiderstand den Wert $R$ hat.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question2-container',
    successMessage: 'Null bedeutet: dieselbe Lichtstärke wie mit dem Filter. Der Filter ist so gewählt, dass das bei der Konzentration $c_0/8$ der Fall ist.',
    incorrectMessage: 'Überlegen Sie, was beim Abgleich mit dem Filter festgelegt wurde.',
    answerFeedback: {
        answer2: 'Der Filter steht für eine Konzentration, nicht für einen Bruchteil des Lichts. Wie viel Licht $c_0/8$ durchlässt, hängt von der Lösung ab. Was wurde beim Abgleich festgelegt?',
        answer3: 'An der Grenzfläche liegt immer dasselbe Niveau, unabhängig vom Filter. Welches ist es, und welches Niveau sucht der Filter $c_0/8$?',
        answer4: 'Beim Abgleich wurde das Potenziometer so eingestellt, dass die Brücke null zeigt. Welcher Widerstand von PW gehörte dazu, und wann stellt er sich wieder ein?',
    },
};

export const question3: MultipleChoiceQuestion = {
    questionId: 'p4-bridge-3-nullmethode',
    question: 'Warum ist der Abgleich auf null hier günstig?',
    options: [
        { value: 'answer1', label: 'Wie der Widerstand von PW von der Lichtstärke abhängt, muss nicht bekannt sein.' },
        { value: 'answer2', label: 'Der Strommesser muss nicht geeicht sein; er muss nur zuverlässig null anzeigen.' },
        { value: 'answer3', label: 'Schwankt die Betriebsspannung, verschiebt sich die Nullstellung nicht.' },
        { value: 'answer4', label: 'Der Zeigerausschlag gibt direkt die Konzentration an.' },
        { value: 'answer5', label: 'Man braucht dafür keine Graufilter.' },
    ],
    correctAnswers: ['answer1', 'answer2', 'answer3'],
    containerId: 'question3-container',
    successMessage: 'Die Nullmethode vergleicht nur: Zweimal dieselbe Lichtstärke ergibt zweimal null. Weder die Kennlinie von PW noch die Eichung des Strommessers noch die genaue Spannung gehen ein, denn das Teilungsverhältnis beider Zweige hängt nicht von der Spannung ab.',
    incompleteMessage: 'Gehen Sie davon aus, dass die Nullmethode nur feststellt, ob zweimal dasselbe Licht ankommt.',
    incorrectMessage: 'Gehen Sie davon aus, dass die Nullmethode nur feststellt, ob zweimal dasselbe Licht ankommt.',
    answerFeedback: {
        answer1: 'Beim Abgleich und bei der Messung fällt dieselbe Lichtstärke auf PW. Muss man dafür wissen, welcher Widerstand zu welcher Lichtstärke gehört?',
        answer2: 'Wird der Ausschlag des Strommessers in eine Zahl umgerechnet, oder zählt nur, ob er null zeigt?',
        answer3: 'Die Nullbedingung ist ein Verhältnis zweier Spannungsteiler an derselben Spannung. Kommt die Spannung darin vor?',
        answer4: 'Der Zeiger zeigt nur an, ob die Brücke abgeglichen ist und zu welcher Seite sie abweicht. Woraus ergibt sich die Konzentration?',
        answer5: 'Womit wird die Brücke auf eine bestimmte Konzentration abgeglichen?',
    },
};

export const question4: SingleChoiceQuestion = {
    questionId: 'p4-bridge-4-zeiger',
    question: 'Die Brücke ist mit dem Filter $c_0/16$ abgeglichen. Der Lichtstreifen liegt nun in dunklerer Lösung, mit mehr Farbstoff als $c_0/16$, und der Zeiger schlägt aus. Was tun Sie?',
    options: [
        { value: 'answer1', label: 'Die Küvette so verschieben, dass der Streifen tiefer ins Wasser kommt, bis der Zeiger null zeigt.' },
        { value: 'answer2', label: 'Das Potenziometer nachstellen, bis der Zeiger null zeigt.' },
        { value: 'answer3', label: 'Den Ausschlag notieren; er gibt an, wie viel Farbstoff zu viel ist.' },
        { value: 'answer4', label: 'Die Küvette so verschieben, dass der Streifen weiter in den Farbstoff kommt.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question4-container',
    successMessage: 'Weiter unten im Wasser ist weniger Farbstoff. Dort liegt die Stelle mit genau $c_0/16$. Die Richtung des Ausschlags sagt Ihnen, in welche Richtung Sie die Küvette verschieben müssen.',
    incorrectMessage: 'Überlegen Sie, wo in der Küvette weniger Farbstoff ist.',
    answerFeedback: {
        answer2: 'Mit dem Potenziometer würden Sie die Brücke auf eine andere Lichtstärke abgleichen. Wofür stünde dann die Nullstellung noch?',
        answer3: 'Der Ausschlag wird nicht in eine Konzentration umgerechnet. Was verstellen Sie bei der Nullmethode?',
        answer4: 'Im Farbstoff ist die Konzentration noch höher. Wo ist weniger Farbstoff als an der jetzigen Stelle?',
    },
};

export const question5: SingleChoiceQuestion = {
    questionId: 'p4-bridge-5-reihenfolge',
    question: 'Wie liegen die Nullstellungen der fünf Filter in der Küvette, von oben nach unten?',
    options: [
        { value: 'answer1', label: '$c_0/2$ am höchsten, an der Grenzfläche; $c_0/32$ am tiefsten im Wasser.' },
        { value: 'answer2', label: '$c_0/32$ am höchsten, $c_0/2$ am tiefsten im Wasser.' },
        { value: 'answer3', label: 'Alle in derselben Höhe, weil die Brücke jedes Mal neu abgeglichen wird.' },
        { value: 'answer4', label: '$c_0/2$ ganz oben im Farbstoff, nahe der Oberfläche, die anderen darunter bis zur Grenzfläche.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question5-container',
    successMessage: 'Die Konzentration nimmt von oben nach unten ab. $c_0/2$ liegt an der Grenzfläche, die kleineren Konzentrationen darunter im Wasser, $c_0/32$ am tiefsten.',
    incorrectMessage: 'Vergleichen Sie die Höhen in der Simulation mit eingeschaltetem Profil.',
    answerFeedback: {
        answer2: 'Oben ist der Farbstoff, unten das Wasser. Wo findet man dann die kleinste Konzentration?',
        answer3: 'Jeder Filter steht für eine andere Konzentration. Liegen verschiedene Konzentrationen in derselben Höhe?',
        answer4: 'Prüfen Sie in der Simulation, wo die Nullstellung für $c_0/2$ liegt. Was ist dort zu Beginn gewesen?',
    },
};
