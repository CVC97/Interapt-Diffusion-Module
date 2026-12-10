import { MultipleChoiceQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 'p3-fick-1-einheit',
    question: 'Welche Einheit hat der Diffusionskoeffizient $D$? Gehen Sie von $j = -D\\,\\partial c/\\partial x$ aus, mit $j$ in $\\mathrm{mol/(m^2\\,s)}$ und $c$ in $\\mathrm{mol/m^3}$.',
    options: [
        { value: 'answer1', label: '$\\mathrm{m^2/s}$' },
        { value: 'answer2', label: '$\\mathrm{m/s}$' },
        { value: 'answer3', label: '$\\mathrm{mol/(m^2\\,s)}$' },
        { value: 'answer4', label: '$\\mathrm{s/m^2}$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: '$\\partial c/\\partial x$ hat die Einheit $\\mathrm{mol/m^4}$. Damit $D \\cdot \\partial c/\\partial x$ die Einheit von $j$ hat, braucht $D$ die Einheit $\\mathrm{m^2/s}$, wie $\\langle \\Delta x^2 \\rangle / t$ bei der Zufallsbewegung.',
    incorrectMessage: 'Bestimmen Sie zuerst die Einheit von $\\partial c/\\partial x$.',
    answerFeedback: {
        answer2: 'Das wäre die Einheit einer Geschwindigkeit. Welche Einheit hat $\\partial c/\\partial x$, und was fehlt bis zur Einheit von $j$?',
        answer3: 'Das ist die Einheit der Stromdichte $j$ selbst. Durch welche Einheit wird sie geteilt, um $D$ zu erhalten?',
        answer4: 'Prüfen Sie, ob Sie $j$ durch $\\partial c/\\partial x$ geteilt haben oder umgekehrt.',
    },
};

export const question2: SingleChoiceQuestion = {
    questionId: 'p3-fick-2-kruemmung',
    question: 'Nach dem 2. Fickschen Gesetz bleibt die Konzentration an einer Stelle gleich, wenn …',
    options: [
        { value: 'answer1', label: '… das Profil dort geradlinig verläuft, auch wenn es abfällt.' },
        { value: 'answer2', label: '… das Profil dort abfällt.' },
        { value: 'answer3', label: '… dort ein Diffusionsstrom fließt.' },
        { value: 'answer4', label: '… die Konzentration dort klein ist.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question2-container',
    successMessage: 'Die Änderung $\\partial c/\\partial t$ ist proportional zur Krümmung $\\partial^2 c/\\partial x^2$. In einem geradlinigen Stück fließt oben so viel hinein wie unten hinaus, auch wenn der Strom selbst nicht null ist.',
    incorrectMessage: 'Vergleichen Sie, was in die dünne Schicht hinein- und was hinausfließt.',
    answerFeedback: {
        answer2: 'Ein Gefälle bedeutet einen Strom. Entscheidend für die Änderung ist aber, ob oben mehr hineinfließt als unten hinaus. Wann ist das gleich?',
        answer3: 'Ein Strom allein ändert die Konzentration nicht. Was muss für den Strom oben und unten an der Schicht gelten, damit sie gleich bleibt?',
        answer4: 'Auch bei kleiner Konzentration kann sie sich schnell ändern. Welche Eigenschaft des Profils bestimmt $\\partial c/\\partial t$?',
    },
};

export const question3: SingleChoiceQuestion = {
    questionId: 'p3-fick-3-grenzflaeche',
    question: 'Welche Konzentration herrscht nach Gl. 8.9 an der ursprünglichen Grenzfläche $u = 0$?',
    options: [
        { value: 'answer1', label: '$c_0/2$, zu jeder Zeit $t > 0$.' },
        { value: 'answer2', label: '$c_0/2$ nur am Anfang, danach immer weniger.' },
        { value: 'answer3', label: '$c_0$, weil der Farbstoff von oben nachgeliefert wird.' },
        { value: 'answer4', label: 'Null, sobald die Diffusion begonnen hat.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question3-container',
    successMessage: 'Mit $u = 0$ ist $\\mathrm{erf}(0) = 0$, also $c = c_0/2$ für jede Zeit. Die Grenzfläche ist der Punkt, an dem das Profil seine Mitte behält: Die Stelle $c_0/2$ wandert nicht.',
    incorrectMessage: 'Setzen Sie $u = 0$ in Gl. 8.9 ein. Welchen Wert hat $\\mathrm{erf}(0)$?',
    answerFeedback: {
        answer2: 'Hängt $c(0,t)$ in Gl. 8.9 überhaupt von $t$ ab? Setzen Sie $u = 0$ ein.',
        answer3: 'Oben wird nachgeliefert, aber unten fließt ebenso viel ab. Was ergibt Gl. 8.9 für $u = 0$?',
        answer4: 'Prüfen Sie, welchen Wert $\\mathrm{erf}(0)$ hat und was daraus für $c$ folgt.',
    },
};

export const question4: SingleChoiceQuestion = {
    questionId: 'p3-fick-4-symmetrie',
    question: 'Bei $u = -1\\,\\mathrm{mm}$ (im Farbstoff) beträgt die Konzentration $0{,}8\\,c_0$. Welche Konzentration herrscht zur selben Zeit bei $u = +1\\,\\mathrm{mm}$?',
    options: [
        { value: 'answer1', label: '$0{,}2\\,c_0$' },
        { value: 'answer2', label: '$0{,}8\\,c_0$' },
        { value: 'answer3', label: '$0{,}4\\,c_0$' },
        { value: 'answer4', label: '$0{,}1\\,c_0$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question4-container',
    successMessage: 'Weil erf ungerade ist, gilt $c(-u) + c(u) = c_0$: Das Profil ist punktsymmetrisch um $(0,\\,c_0/2)$. Was oben fehlt, ist unten angekommen.',
    incorrectMessage: 'Nutzen Sie $\\mathrm{erf}(-y) = -\\mathrm{erf}(y)$ und addieren Sie $c(-u)$ und $c(u)$.',
    answerFeedback: {
        answer2: 'Das Profil fällt von oben nach unten ab. Kann die Konzentration im Wasser so hoch sein wie im Farbstoff im gleichen Abstand?',
        answer3: 'Prüfen Sie, ob Sie halbiert haben. Was ergibt $c(-u) + c(u)$, wenn erf ungerade ist?',
        answer4: 'Addieren Sie $c(-u)$ und $c(u)$ mit Gl. 8.9. Was kommt heraus?',
    },
};

export const question5: SingleChoiceQuestion = {
    questionId: 'p3-fick-5-dehnung',
    question: 'Wie sieht das Profil zur Zeit $4t$ im Vergleich zur Zeit $t$ aus?',
    options: [
        { value: 'answer1', label: 'Gleiche Form, entlang $u$ um den Faktor 2 gestreckt.' },
        { value: 'answer2', label: 'Gleiche Form, entlang $u$ um den Faktor 4 gestreckt.' },
        { value: 'answer3', label: 'Gleiche Form, um eine feste Strecke ins Wasser verschoben.' },
        { value: 'answer4', label: 'Flacher, und die Stelle $c_0/2$ liegt tiefer im Wasser.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question5-container',
    successMessage: 'Jedes Niveau liegt bei $u = y\\sqrt{4Dt}$. Bei vierfacher Zeit verdoppelt sich $\\sqrt{4Dt}$, also jeder Abstand von der Grenzfläche. Die Stelle $c_0/2$ bleibt bei $u = 0$.',
    incorrectMessage: 'Gehen Sie von $u = y\\sqrt{4Dt}$ aus.',
    answerFeedback: {
        answer2: 'Die Abstände wachsen nicht proportional zu $t$. Wie ändert sich $\\sqrt{4Dt}$ bei vierfacher Zeit?',
        answer3: 'Dann wanderte auch die Stelle $c_0/2$. Wo liegt sie zu jeder Zeit?',
        answer4: 'Flacher stimmt, aber wo liegt $c_0/2$ zu jeder Zeit? Und um welchen Faktor wachsen die Abstände?',
    },
};

export const question6: MultipleChoiceQuestion = {
    questionId: 'p3-fick-6-geraden',
    question: 'Welche Aussagen über die Geraden im Diagramm $x^2$ gegen $t$ treffen für ideal geschichtete Flüssigkeiten zu?',
    options: [
        { value: 'answer1', label: 'Alle Geraden gehen durch den Ursprung.' },
        { value: 'answer2', label: 'Die Gerade für $c_0/8$ ist steiler als die für $c_0/4$.' },
        { value: 'answer3', label: 'Für $c_0/2$ ist die Steigung null.' },
        { value: 'answer4', label: 'Die Steigung hängt nicht von $D$ ab.' },
        { value: 'answer5', label: 'Alle Niveaus haben dieselbe Steigung.' },
    ],
    correctAnswers: ['answer1', 'answer2', 'answer3'],
    containerId: 'question6-container',
    successMessage: 'Die Steigung ist $4y^2D$. Ein Niveau mit weniger Farbstoff hat ein größeres $y$ und liegt tiefer: Seine Gerade ist steiler. Für $c_0/2$ ist $y = 0$.',
    incompleteMessage: 'Gehen Sie von $x^2 = 4y^2Dt$ aus und überlegen Sie, wovon $y$ abhängt.',
    incorrectMessage: 'Gehen Sie von $x^2 = 4y^2Dt$ aus und überlegen Sie, wovon $y$ abhängt.',
    answerFeedback: {
        answer1: 'Welchen Wert hat $x^2 = 4y^2Dt$ bei $t = 0$?',
        answer2: 'Welches der beiden Niveaus liegt zur selben Zeit tiefer im Wasser, hat also das größere $y$?',
        answer3: 'Wo liegt $c_0/2$ zu jeder Zeit, und welches $y$ gehört dazu?',
        answer4: 'In der Steigung $4y^2D$ steht $D$. Was bedeutet das für das Bestimmen von $D$?',
        answer5: 'Hat jedes Niveau dasselbe $y$? Vergleichen Sie die Lage von $c_0/4$ und $c_0/8$ im Profil.',
    },
};

export const question7: SingleChoiceQuestion = {
    questionId: 'p3-fick-7-y-achtel',
    question: 'Bestimmen Sie $y$ für das Niveau $c_0/8$ aus dem Graphen der Fehlerfunktion.',
    options: [
        { value: 'answer1', label: '$y \\approx 0{,}81$' },
        { value: 'answer2', label: '$y \\approx 0{,}48$' },
        { value: 'answer3', label: '$y \\approx 0{,}11$' },
        { value: 'answer4', label: '$y \\approx 1{,}62$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question7-container',
    successMessage: 'Aus $\\tfrac18 = \\tfrac12[1 - \\mathrm{erf}(y)]$ folgt $\\mathrm{erf}(y) = 0{,}75$, und der Graph gibt $y \\approx 0{,}81$, also $4y^2 \\approx 2{,}6$.',
    incorrectMessage: 'Stellen Sie zuerst Gl. 8.9 nach $\\mathrm{erf}(y)$ um, wie im Beispiel für $c_0/4$.',
    answerFeedback: {
        answer2: 'Das ist der Wert für $c_0/4$ aus dem Beispiel. Welchen Wert muss $\\mathrm{erf}(y)$ für $c_0/8$ haben?',
        answer3: 'Prüfen Sie, ob Sie $\\mathrm{erf}(y) = 1/8$ gesetzt haben. Stellen Sie $\\tfrac18 = \\tfrac12[1 - \\mathrm{erf}(y)]$ um.',
        answer4: 'Das ist das Doppelte eines anderen Werts. Lesen Sie $y$ direkt am Graphen ab, ohne weiteren Faktor.',
    },
};

export const question8: SingleChoiceQuestion = {
    questionId: 'p3-fick-8-d-berechnen',
    question: 'Die Auftragung $u^2$ gegen $t$ für das Niveau $c_0/8$ ergibt die Steigung $m = 2{,}0 \\cdot 10^{-9}\\,\\mathrm{m^2/s}$ (ausgedachter Wert). Welcher Diffusionskoeffizient folgt?',
    options: [
        { value: 'answer1', label: '$D \\approx 7{,}6 \\cdot 10^{-10}\\,\\mathrm{m^2/s}$' },
        { value: 'answer2', label: '$D \\approx 2{,}0 \\cdot 10^{-9}\\,\\mathrm{m^2/s}$' },
        { value: 'answer3', label: '$D \\approx 5{,}0 \\cdot 10^{-10}\\,\\mathrm{m^2/s}$' },
        { value: 'answer4', label: '$D \\approx 5{,}3 \\cdot 10^{-9}\\,\\mathrm{m^2/s}$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question8-container',
    successMessage: 'Mit $4y^2 \\approx 2{,}6$ für $c_0/8$ ist $D = m/(4y^2) \\approx 2{,}0 \\cdot 10^{-9}\\,\\mathrm{m^2/s} / 2{,}6 \\approx 7{,}6 \\cdot 10^{-10}\\,\\mathrm{m^2/s}$.',
    incorrectMessage: 'Die Steigung ist $4y^2D$. Teilen Sie durch den Wert von $4y^2$ für $c_0/8$.',
    answerFeedback: {
        answer2: 'Das ist die Steigung selbst. Welcher Faktor steht in $u^2 = 4y^2Dt$ vor $D$?',
        answer3: 'Hier wurde nur durch 4 geteilt. Was ist mit dem Faktor $y^2$?',
        answer4: 'Prüfen Sie, ob Sie durch $4y^2$ geteilt oder damit multipliziert haben.',
    },
};

export const question9: SingleChoiceQuestion = {
    questionId: 'p3-fick-9-achsenabschnitt',
    question: 'In einer Auftragung $u^2$ gegen $t$ liegen die Punkte auf einer Geraden, die aber nicht durch den Ursprung geht, sondern einen kleinen positiven Achsenabschnitt hat. Was folgt daraus?',
    options: [
        { value: 'answer1', label: 'Die Steigung liefert $D$ trotzdem; der Abschnitt kann von einer Übergangszone beim Schichten stammen, die wie ein Zeitvorsprung wirkt.' },
        { value: 'answer2', label: 'Die Messung ist unbrauchbar, weil Gl. 8.9 eine Gerade durch den Ursprung verlangt.' },
        { value: 'answer3', label: 'Man berechnet $D$ besser aus dem letzten Messpunkt allein, mit $D = u^2/(4y^2t)$.' },
        { value: 'answer4', label: 'Die Diffusion verläuft in diesem Fall nicht mit $\\sqrt{t}$.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question9-container',
    successMessage: 'Mit einem Zeitvorsprung $t_0$ gilt $u^2 = 4y^2D\\,(t + t_0)$: gleiche Steigung, verschobene Gerade. Deshalb bestimmt man $D$ aus der Steigung.',
    incorrectMessage: 'Überlegen Sie, wie eine Gerade $u^2 = 4y^2D\\,(t + t_0)$ aussieht.',
    answerFeedback: {
        answer2: 'Die Punkte liegen auf einer Geraden. Welche Größe der Geraden enthält $D$, und hängt sie vom Achsenabschnitt ab?',
        answer3: 'Ein einzelner Punkt enthält den Achsenabschnitt mit. Welche Größe der Geraden ist davon unabhängig?',
        answer4: 'Die Punkte liegen auf einer Geraden in $u^2$ gegen $t$. Was sagt das über den Zusammenhang von $u$ und $t$?',
    },
};
