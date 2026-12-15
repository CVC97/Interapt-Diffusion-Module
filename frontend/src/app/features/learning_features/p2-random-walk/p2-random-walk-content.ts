// ── Page 1: Brownsche Bewegung ─────────────────────────────────────────────

export const walkText1a = `
    Die Moleküle einer Flüssigkeit sind ständig in Bewegung und stoßen dabei unablässig zusammen. Ein Farbstoffmolekül
    wird bei jedem Stoß in eine neue, zufällige Richtung gelenkt. Sein Weg ist eine
    <a data-glossary="random-walk" class="glossary-link">Zufallsbewegung</a>: Jeder Schritt ist unabhängig vom vorigen und
    unabhängig davon, wo die anderen Teilchen sind. Diese
    <a data-glossary="brownian-motion" class="glossary-link">Brownsche Bewegung</a> ist die einzige Ursache der Diffusion.
    Es gibt <strong>keine Kraft</strong>, die den Farbstoff ins Wasser zieht oder drückt.
`;

export const walkText1b = `
    <strong>Aufgabe:</strong> Die Simulation zeigt einen Ausschnitt der Küvette, 4 mm über und unter der Grenzfläche.
    Oben liegt die Farbstofflösung, unten das Wasser. Schalten Sie „Teilchen verfolgen“ ein und beobachten Sie den Weg
    eines einzelnen Punktes. Mit dem Zeitraffer läuft die Simulation schneller.
`;

export const walkText1c = `
    <strong>Was die Punkte bedeuten:</strong> Jeder Punkt steht für sehr viele Moleküle. Ein echtes Molekül stößt in einer
    Flüssigkeit etwa $10^{12}$-mal pro Sekunde mit seinen Nachbarn zusammen und legt zwischen zwei Stößen nur einen
    Bruchteil eines Nanometers zurück. Die Simulation zeigt nur, was davon nach vielen Stößen übrig bleibt: einen kleinen
    Schritt in zufälliger Richtung pro Bild.
`;


// ── Page 2: Der Nettostrom ─────────────────────────────────────────────────

export const walkText2a = `
    Jedes Teilchen springt mit gleicher Wahrscheinlichkeit nach oben wie nach unten. Trotzdem breitet sich der Farbstoff
    insgesamt nach unten aus.<br><br>
    <strong>Aufgabe:</strong> Lassen Sie die Simulation mindestens 10 Minuten laufen und vergleichen Sie die beiden Zahlen
    des Zählers an der Grenzfläche. Er prüft alle 30 Sekunden (Zeit $t$ in der Simulation), welche Punkte seit der letzten
    Prüfung die Seite der ursprünglichen Grenzfläche gewechselt haben, und zählt die Wechsel nach unten und nach oben
    jeweils zusammen.
`;

export const walkText2b = `
    <strong>Der Nettostrom ist ein statistischer Effekt.</strong> Knapp über der Grenzfläche sind viele Teilchen, knapp
    darunter wenige. Jedes einzelne überquert die Linie mit derselben Wahrscheinlichkeit, aber oben sind mehr, die es
    versuchen. Je größer der Unterschied der Konzentrationen auf kurzer Strecke, desto größer der Überschuss. Das ist
    das <a data-glossary="ficks-laws" class="glossary-link">1. Ficksche Gesetz</a> in Worten: Der Diffusionsstrom zeigt
    von hoher zu niedriger Konzentration und ist proportional zum Konzentrationsgefälle.
`;


// ── Page 3: Wie weit in welcher Zeit? ──────────────────────────────────────

export const walkText3a = `
    Bevor Sie die nächste Simulation starten, eine Vorhersage:
`;

export const walkText3b = `
    <strong>Aufgabe:</strong> Die Simulation verfolgt nun, wie weit sich jeder Punkt von seinem Startort entfernt hat.
    Rechts sehen Sie das <em>mittlere Verschiebungsquadrat</em> $\\langle \\Delta x^2 \\rangle$ aller Punkte gegen die Zeit.
    Lassen Sie die Simulation mindestens 30 Minuten laufen und beobachten Sie, wie die Punkte im Diagramm liegen.
`;

export const walkText3c = `
    Die Punkte liegen auf einer Geraden: Das mittlere Verschiebungsquadrat wächst <em>proportional zur Zeit</em>. Für eine
    Zufallsbewegung in einer Richtung gilt
    $$\\langle \\Delta x^2 \\rangle = 2Dt.$$
    Der Diffusionskoeffizient $D$ gibt an, wie schnell sich die Teilchen ausbreiten. Eine typische Strecke, die
    <a data-glossary="diffusion-length" class="glossary-link">Diffusionslänge</a>, wächst also mit $\\sqrt{t}$, nicht mit $t$:
    Für die doppelte Strecke braucht es die vierfache Zeit. Eine gerichtete Bewegung mit fester Geschwindigkeit sähe
    anders aus: Dort wüchse die Strecke proportional zu $t$ und das Quadrat mit $t^2$.<br><br>
    Im Versuch werden Sie statt $\\langle \\Delta x^2 \\rangle$ die Lage einer Konzentration messen. Dort taucht im Nenner
    $4Dt$ statt $2Dt$ auf; woher dieser Faktor kommt, zeigt das nächste Kapitel.
`;
