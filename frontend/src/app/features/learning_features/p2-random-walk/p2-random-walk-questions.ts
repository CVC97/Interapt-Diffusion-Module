import { MultipleChoiceQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 'p2-random-walk-1-antrieb',
    question: 'Was bringt den Farbstoff in der Küvette ins Wasser darunter?',
    options: [
        { value: 'answer1', label: 'Keine Kraft: Jedes Teilchen bewegt sich zufällig, und weil oben mehr Teilchen sind, gelangen mehr nach unten als nach oben.' },
        { value: 'answer2', label: 'Die Schwerkraft: Farbstoffmoleküle sind schwerer als Wassermoleküle und sinken ab.' },
        { value: 'answer3', label: 'Eine Abstoßung zwischen den Farbstoffmolekülen drückt sie auseinander.' },
        { value: 'answer4', label: 'Das Wasser zieht den Farbstoff an, bis die Konzentration überall gleich ist.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: 'Jedes Teilchen springt so oft nach oben wie nach unten, unabhängig von den anderen. Die Ausbreitung nach unten entsteht nur dadurch, dass oben mehr Teilchen sind.',
    incorrectMessage: 'Beobachten Sie das verfolgte Teilchen: Bewegt es sich bevorzugt in eine Richtung?',
    answerFeedback: {
        answer2: 'Sinken durch die Schwerkraft wäre eine gerichtete Bewegung: Alle Teilchen würden gemeinsam nach unten wandern. Bewegt sich das verfolgte Teilchen bevorzugt nach unten?',
        answer3: 'In der Simulation springt jedes Teilchen unabhängig davon, wo die anderen sind. Wie kann dann trotzdem eine Ausbreitung entstehen?',
        answer4: 'Eine Anziehung wäre eine Kraft mit einer Richtung. Springt das verfolgte Teilchen bevorzugt in eine Richtung?',
    },
};

export const question2: SingleChoiceQuestion = {
    questionId: 'p2-random-walk-2-einzelteilchen',
    question: 'Ein Teilchen startet knapp über der Grenzfläche. Was lässt sich über seinen Ort nach 10 Minuten sagen?',
    options: [
        { value: 'answer1', label: 'Es ist ebenso wahrscheinlich darüber wie darunter; im Mittel bleibt es am Startort, nur die Streuung um ihn wächst.' },
        { value: 'answer2', label: 'Es ist mit Sicherheit unterhalb der Grenzfläche, weil der Farbstoff nach unten diffundiert.' },
        { value: 'answer3', label: 'Es ist wieder genau an seinem Startort.' },
        { value: 'answer4', label: 'Es ist am oberen Rand der Lösung, weil die Teilchen unter ihm es zurückdrängen.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question2-container',
    successMessage: 'Für ein einzelnes Teilchen gibt es keine bevorzugte Richtung. Sein Ort ist nach 10 Minuten zufällig um den Startort verteilt, und diese Verteilung wird mit der Zeit breiter.',
    incorrectMessage: 'Überlegen Sie, ob ein einzelnes Teilchen weiß, wo die Grenzfläche ist.',
    answerFeedback: {
        answer2: 'Die Ausbreitung nach unten ist eine Aussage über viele Teilchen. Bevorzugt ein einzelnes Teilchen eine Richtung?',
        answer3: 'Mit jedem zufälligen Schritt entfernt sich das Teilchen typischerweise weiter vom Startort. Wo liegt es dann im Mittel, und wie weit streut es?',
        answer4: 'Die Teilchen beeinflussen sich in der Simulation nicht gegenseitig. Hat das verfolgte Teilchen eine Vorzugsrichtung?',
    },
};

export const question3: SingleChoiceQuestion = {
    questionId: 'p2-random-walk-3-nettostrom',
    question: 'Der Zähler zeigt deutlich mehr Durchgänge nach unten als nach oben. Woran liegt das?',
    options: [
        { value: 'answer1', label: 'Über der Grenzfläche sind mehr Teilchen, die sie zufällig überqueren können, als darunter.' },
        { value: 'answer2', label: 'Die Teilchen springen bevorzugt nach unten.' },
        { value: 'answer3', label: 'Teilchen, die einmal unten sind, kehren seltener um.' },
        { value: 'answer4', label: 'Die oberen Teilchen werden von den Teilchen über ihnen nach unten gedrückt.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question3-container',
    successMessage: 'Jedes Teilchen überquert die Linie mit derselben Wahrscheinlichkeit, aber oben sind mehr Teilchen, die es tun. Der Überschuss nach unten ist der Nettostrom.',
    incorrectMessage: 'Vergleichen Sie, wie viele Punkte knapp über und knapp unter der Linie liegen.',
    answerFeedback: {
        answer2: 'Jeder Schritt ist in der Simulation nach oben so wahrscheinlich wie nach unten. Was ist über und unter der Linie verschieden?',
        answer3: 'Ein Teilchen unten springt genauso zufällig wie eines oben. Wie viele Punkte liegen knapp über und knapp unter der Linie?',
        answer4: 'Die Teilchen beeinflussen sich in der Simulation nicht. Woher kommt dann der Überschuss nach unten?',
    },
};

export const question4: MultipleChoiceQuestion = {
    questionId: 'p2-random-walk-4-fick1',
    question: 'Welche Aussagen über den Diffusionsstrom $j$ treffen zu?',
    options: [
        { value: 'answer1', label: 'Er zeigt von Orten hoher zu Orten niedriger Konzentration.' },
        { value: 'answer2', label: 'Er ist proportional dazu, wie stark sich die Konzentration mit dem Ort ändert.' },
        { value: 'answer3', label: 'Ist die Konzentration überall gleich, bewegen sich die Teilchen nicht mehr.' },
        { value: 'answer4', label: 'Ist die Konzentration überall gleich, ist der Nettostrom null.' },
        { value: 'answer5', label: 'Er hängt nur von der Konzentration selbst ab, nicht von ihrer Änderung mit dem Ort.' },
    ],
    correctAnswers: ['answer1', 'answer2', 'answer4'],
    containerId: 'question4-container',
    successMessage: 'Der Strom entsteht aus dem Unterschied der Konzentrationen auf kurzer Strecke: Er zeigt bergab und ist proportional zum Gefälle. Bei gleichmäßiger Verteilung springen die Teilchen weiter, nur gleich oft in jede Richtung.',
    incompleteMessage: 'Gehen Sie vom Zähler aus: Wovon hängt der Überschuss der Durchgänge nach unten ab?',
    incorrectMessage: 'Gehen Sie vom Zähler aus: Wovon hängt der Überschuss der Durchgänge nach unten ab?',
    answerFeedback: {
        answer1: 'Auf welcher Seite der Linie lagen mehr Teilchen, und in welche Richtung ging der Überschuss?',
        answer2: 'Stellen Sie sich zwei Profile vor, eines steil, eines flach. Bei welchem ist der Unterschied über und unter einer Linie größer?',
        answer3: 'Die Brownsche Bewegung hört nicht auf, wenn der Farbstoff gleichmäßig verteilt ist. Was passiert dann am Zähler?',
        answer4: 'Wenn oben und unten gleich viele Teilchen sind, wie verhalten sich dann die Durchgänge in beide Richtungen?',
        answer5: 'Denken Sie an eine überall hohe, aber gleichmäßige Konzentration. Gibt es dort einen Überschuss in eine Richtung?',
    },
};

export const question5: SingleChoiceQuestion = {
    questionId: 'p2-random-walk-5-erwartung',
    question: 'Vorhersage: Nach 10 Minuten hat sich der Farbstoff etwa 1 mm weit ins Wasser ausgebreitet. Nach welcher Zeit erreicht er etwa 2 mm?',
    options: [
        { value: 'answer1', label: 'Nach etwa 20 Minuten.' },
        { value: 'answer2', label: 'Nach etwa 40 Minuten.' },
        { value: 'answer3', label: 'Nach etwa 100 Minuten.' },
    ],
    correctAnswer: 'answer2',
    containerId: 'question5-container',
    successMessage: 'Bei einer Zufallsbewegung wächst das Quadrat der Strecke mit der Zeit. Für die doppelte Strecke braucht es die vierfache Zeit. Prüfen Sie es gleich in der Simulation.',
    incorrectMessage: 'Überlegen Sie, ob die Ausbreitung mit fester Geschwindigkeit geschieht.',
    answerFeedback: {
        answer1: 'Das wäre eine Ausbreitung mit fester Geschwindigkeit, wie bei gerichteter Bewegung. Bleibt eine Zufallsbewegung so schnell wie am Anfang?',
        answer3: 'Die Ausbreitung wird langsamer, aber nicht so stark. Wie wächst bei einer Zufallsbewegung das Quadrat der Strecke mit der Zeit?',
    },
};

export const question6: SingleChoiceQuestion = {
    questionId: 'p2-random-walk-6-wurzel',
    question: 'Nach einer Zeit $t_1$ haben sich die Teilchen typischerweise um die Strecke $\\ell$ ausgebreitet. Nach welcher Zeit beträgt die typische Strecke $3\\ell$?',
    options: [
        { value: 'answer1', label: 'Nach $9\\,t_1$.' },
        { value: 'answer2', label: 'Nach $3\\,t_1$.' },
        { value: 'answer3', label: 'Nach $\\sqrt{3}\\,t_1$.' },
        { value: 'answer4', label: 'Nach $6\\,t_1$.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question6-container',
    successMessage: 'Die Strecke wächst mit $\\sqrt{t}$, ihr Quadrat mit $t$. Die dreifache Strecke braucht also die $3^2 = 9$-fache Zeit.',
    incorrectMessage: 'Setzen Sie an, dass das Quadrat der Strecke proportional zur Zeit wächst.',
    answerFeedback: {
        answer2: 'Das gälte für eine Strecke, die proportional zur Zeit wächst. Welche Größe wächst bei der Diffusion proportional zu $t$?',
        answer3: 'Hier ist die Abhängigkeit umgekehrt. Die Strecke wächst mit $\\sqrt{t}$: Welche Zeit gehört dann zur dreifachen Strecke?',
        answer4: 'Prüfen Sie, wie Sie aus $\\langle \\Delta x^2 \\rangle \\propto t$ die Zeit für die dreifache Strecke berechnen.',
    },
};
