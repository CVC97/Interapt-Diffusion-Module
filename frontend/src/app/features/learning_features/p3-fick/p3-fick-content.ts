// ── Page 1: Fluss und Bilanz ───────────────────────────────────────────────

export const fickText1a = `
    Das <a data-glossary="ficks-laws" class="glossary-link">1. Ficksche Gesetz</a> fasst den Nettostrom aus dem
    vorigen Kapitel in eine Formel. Die Stromdichte $j$ gibt an, wie viel Farbstoff pro Zeit durch eine Fläche tritt:
    $$j = -D\\,\\frac{\\partial c}{\\partial x}.$$
    Das Minuszeichen sagt: Der Strom fließt dorthin, wo die Konzentration abnimmt. Der Diffusionskoeffizient $D$ hat die
    Einheit $\\mathrm{m^2/s}$. Im Versuch zeigt $x$ von der Grenzfläche senkrecht nach unten ins Wasser; das Skript nennt
    diese Koordinate $u$.
`;

export const fickText1b = `
    Bilanz einer dünnen Schicht zwischen $x$ und $x + \\mathrm{d}x$: Oben tritt der Strom $j(x)$ ein, unten $j(x + \\mathrm{d}x)$ aus.
`;

export const fickText1c = `
    <strong>Bilanz:</strong> Farbstoff entsteht und verschwindet nicht. In der dünnen Schicht nimmt seine Menge also genau
    um das zu, was oben mehr hinein- als unten hinausfließt:
    $$\\frac{\\partial c}{\\partial t}\\,\\mathrm{d}x = j(x) - j(x + \\mathrm{d}x)
      \\quad\\Rightarrow\\quad \\frac{\\partial c}{\\partial t} = -\\frac{\\partial j}{\\partial x}.$$
    Das ist die <a data-glossary="continuity-equation" class="glossary-link">Kontinuitätsgleichung</a>. Setzt man das
    1. Ficksche Gesetz ein, erhält man das <strong>2. Ficksche Gesetz</strong>:
    $$\\frac{\\partial c}{\\partial t} = D\\,\\frac{\\partial^2 c}{\\partial x^2}.$$
    (Das gilt, wenn $D$ nicht selbst von der Konzentration abhängt.) In Worten: Die Konzentration ändert sich dort, wo das
    Profil gekrümmt ist. Wo es nach oben gewölbt ist, fließt mehr hinein als hinaus, und die Konzentration steigt.
`;


// ── Page 2: Die Lösung ─────────────────────────────────────────────────────

export const fickText2a = `
    Für den Versuch braucht man die Lösung des 2. Fickschen Gesetzes für zwei überschichtete Flüssigkeiten: Zu Beginn ist
    die Konzentration $c_0$ oberhalb der Grenzfläche ($u \\le 0$) und null darunter. Die Lösung (Gl. 8.9 im Skript) lautet
    $$c(u,t) = \\frac{c_0}{2}\\left[1 - \\mathrm{erf}\\!\\left(\\frac{u}{\\sqrt{4Dt}}\\right)\\right].$$
    Darin steht die <a data-glossary="error-function" class="glossary-link">Gaußsche Fehlerfunktion</a>
    $$\\mathrm{erf}(y) = \\frac{2}{\\sqrt{\\pi}}\\int_0^y e^{-v^2}\\,\\mathrm{d}v.$$
    <strong>Gauß-Funktion und Fehlerfunktion sind nicht dasselbe:</strong> Die Gauß-Funktion $e^{-v^2}$ steht unter dem
    Integral. Sie hat ihr Maximum bei $0$ und fällt nach beiden Seiten auf null ab. Richtig normiert ist sie die Dichte der
    Normalverteilung, die Sie aus der Fehlerrechnung kennen. Die Fehlerfunktion ist das Integral darüber: Sie steigt von
    $-1$ über $\\mathrm{erf}(0) = 0$ bis $1$ und ist ungerade, $\\mathrm{erf}(-y) = -\\mathrm{erf}(y)$.
`;

export const fickText2b = `
    Die Fehlerfunktion $\\mathrm{erf}(y)$, wie Bild 8.2b des Skripts. Markiert ist das Beispiel der letzten Seite dieses Kapitels.
`;

export const fickText2c = `
    Das Skript löst das 2. Ficksche Gesetz mit einer Fouriertransformation. Jede räumliche Welle mit Wellenzahl $k$ im
    Anfangsprofil klingt dabei mit $e^{-k^2Dt}$ ab: kurze Wellen, also scharfe Kanten, verschwinden schnell, lange
    bleiben. Transformiert man zurück, wird die scharfe Stufe mit einer Gauß-Funktion der Breite $\\sqrt{2Dt}$
    verschmiert, und das Integral über diese Gauß-Funktion führt auf die Fehlerfunktion.<br><br>
    Das Skript sagt selbst: Im 2. Semester müssen Sie nicht jeden Schritt nachvollziehen. Entscheidend sind das Ergebnis
    und dass das Problem analytisch lösbar ist.
`;

export const fickText2d = `
    <strong>Woher kommt die 4 in $\\sqrt{4Dt}$?</strong> Die Gauß-Funktion, mit der die Stufe verschmiert wird, ist
    $e^{-v^2/(4Dt)}$. Ihre Breite (Standardabweichung) ist $\\sqrt{2Dt}$, genau die Ausbreitung
    $\\langle \\Delta x^2 \\rangle = 2Dt$ der Zufallsbewegung aus dem vorigen Kapitel. Die 4 ist also keine andere Physik,
    sondern kommt aus der Schreibweise der Fehlerfunktion, die $e^{-v^2}$ ohne Faktor $\\tfrac12$ im Exponenten verwendet.
`;


// ── Page 3: Das Profil im Zeitverlauf ──────────────────────────────────────

export const fickText3a = `
    In Gl. 8.9 tauchen $u$ und $t$ nur in der Kombination $y = u/\\sqrt{4Dt}$ auf. Zu jeder Konzentration gehört also ein
    fester Wert $y$, und diese Konzentration liegt immer bei
    $$u = y\\,\\sqrt{4Dt} \\qquad\\text{also}\\qquad u^2 = 4y^2\\,D\\,t.$$
    Jedes Niveau wandert mit $\\sqrt{t}$ ins Wasser, und $u^2$ gegen $t$ aufgetragen ergibt eine Gerade durch den
    Ursprung mit der Steigung $4y^2D$. Das Profil behält seine Form und wird nur gestreckt.
`;

export const fickText3b = `
    Konzentrationsprofile nach Gl. 8.9 auf der Längenskala des Versuchs, wie Bild 8.2a des Skripts. Bei $\\sqrt{4Dt} = 0$
    ist es die Stufe zu Beginn.
`;

export const fickText3c = `
    <strong>Aufgabe:</strong> Die Simulation zeigt links das Profil $c/c_0$ gegen $x$ und rechts $x^2$ des markierten
    Niveaus gegen die Zeit. Lassen Sie die Zeit laufen (oder ziehen Sie am Regler „Zeit“) und beobachten Sie mindestens
    zwei Niveaus, bis über 60 Minuten.
`;


// ── Page 4: Von der Steigung zu D ──────────────────────────────────────────

export const fickText4a = `
    <strong>Beispiel mit dem Niveau $c_0/4$.</strong> Aus Gl. 8.9 folgt für $c = c_0/4$:
    $$\\tfrac{1}{4} = \\tfrac{1}{2}\\,[1 - \\mathrm{erf}(y)] \\quad\\Rightarrow\\quad \\mathrm{erf}(y) = \\tfrac{1}{2}.$$
    Aus dem Graphen der Fehlerfunktion (vorige Seite) lesen Sie $y \\approx 0{,}48$ ab, also $4y^2 \\approx 0{,}91$.
    Angenommen, die Auftragung $u^2$ gegen $t$ für dieses Niveau ergibt in einem Versuch mit einem anderen Farbstoff die
    Steigung $m = 7{,}3 \\cdot 10^{-10}\\,\\mathrm{m^2/s}$ (ausgedachter Wert). Dann ist
    $$D = \\frac{m}{4y^2} \\approx \\frac{7{,}3 \\cdot 10^{-10}\\,\\mathrm{m^2/s}}{0{,}91} \\approx 8{,}0 \\cdot 10^{-10}\\,\\mathrm{m^2/s}.$$
`;

export const fickText4b = `
    Für Ihre Messungen (1) und (2) im Labor brauchen Sie $y$ für $c_0/16$ und $c_0/32$. Diese Werte bestimmen Sie in Ihrem
    Protokoll selbst: aus Gl. 8.10, aus einer Näherung oder aus dem Graphen der Fehlerfunktion.
`;

export const fickText4c = `
    <strong>Warum die Steigung und nicht ein einzelner Punkt?</strong> Beim Schichten vermischen sich die Flüssigkeiten
    an der Grenze ein wenig. Diese Übergangszone wirkt wie ein Zeitvorsprung $t_0$: Das Profil sieht von Anfang an so aus,
    als liefe die Diffusion schon eine Weile. Dann gilt $u^2 = 4y^2D\\,(t + t_0)$: Die Gerade hat einen Achsenabschnitt,
    aber dieselbe Steigung. Ein einzelner Punkt $u^2/(4y^2t)$ würde $D$ deshalb verfälschen, die Steigung nicht.<br><br>
    Und woher kennen Sie $u = 0$? Die Höhenskala hat ihren Nullpunkt nicht an der Grenzfläche. Welches Niveau die
    Grenzfläche markiert, haben Sie auf den vorigen Seiten gesehen.
`;
