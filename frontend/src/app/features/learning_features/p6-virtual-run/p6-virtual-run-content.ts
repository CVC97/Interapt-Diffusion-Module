// ── Page 1: Messung (1) und (2) ────────────────────────────────────────────

export const runText1a = `
    In diesem optionalen Kapitel führen Sie den ganzen Versuch einmal durch, mit simulierten Daten, die Sie wie Ihre
    eigenen auswerten. Die Simulation rechnet mit einem eigenen Diffusionskoeffizienten $D$: Er ist bei jedem Durchgang ein
    anderer und liegt nicht beim Wert aus dem Skript. Ihre Messwerte bleiben gespeichert, wenn Sie die Seite verlassen.
    Die Zeit läuft aber nur, solange die Simulation auf der Seite läuft.<br><br>
    <strong>Bedienung:</strong>
    <ul>
        <li><strong>Zeitraffer:</strong> wie viel schneller als in Wirklichkeit die Stoppuhren laufen.</li>
        <li><strong>Graufilter:</strong> die Brücke wird mit dem gewählten Filter neu abgeglichen. Wie im Labor kostet jeder
            Wechsel Zeit (etwa 45 Sekunden), auch während der Pause.</li>
        <li><strong>Höhe:</strong> die Höhenverstellung; mit − und + in Schritten der Ablesegenauigkeit (0,05 mm). Eine größere
            Höhe hebt die Küvette an: Der Lichtstreifen fällt dann durch eine tiefere Stelle, weiter im Wasser.</li>
        <li><strong>Messwert notieren:</strong> schreibt Zeit, Filter und Höhe in die Tabelle unter der Simulation.</li>
        <li><strong>Küvette wechseln:</strong> stellt die Küvette beiseite und setzt die andere ein. Beim ersten Wechsel wird
            Küvette 2 geschichtet, und Stoppuhr 2 startet.</li>
    </ul>
`;

export const runText1b = `
    <strong>Aufgabe:</strong> Küvette 1 ist gerade geschichtet, die Brücke ist auf $c_0/16$ abgeglichen. Starten Sie mit
    „Weiter“.
    <ol>
        <li><strong>Messung (1):</strong> Halten Sie den Zeiger mit der Höhe auf null und notieren Sie etwa alle 30 Sekunden
            auf Stoppuhr 1 einen Messwert, mindestens 8.</li>
        <li><strong>Messung (2):</strong> Wählen Sie den Filter $c_0/32$ und wechseln Sie dann zu Küvette 2. Verfolgen Sie
            die Zone $c_0/32$ ebenso, mit mindestens 8 Messwerten.</li>
    </ol>
    Ein falsch notierter Wert lässt sich in der Tabelle löschen.
`;


// ── Page 2: Messung (3) und (4) ────────────────────────────────────────────

export const runText2a = `
    <strong>Aufgabe:</strong>
    <ol>
        <li><strong>Messung (3):</strong> Warten Sie mit Küvette 2 im Strahl, bis Stoppuhr 2 etwa 40 Minuten zeigt. Messen Sie
            dann das Profil: mit jedem Filter von $c_0/2$ bis $c_0/32$ die Nullstellung suchen und notieren, und dann wieder
            zurück bis $c_0/2$.</li>
        <li><strong>Messung (4):</strong> Wechseln Sie zu Küvette 1 und warten Sie, bis Stoppuhr 1 etwa 100 Minuten zeigt.
            Messen Sie das Profil ebenso.</li>
    </ol>
    Achten Sie auf die Stoppuhr, während Sie die Reihe messen.
`;


// ── Page 3: Auswerten ──────────────────────────────────────────────────────

export const runText3a = `
    Ihre Messwerte. Die Tabelle können Sie als CSV-Datei herunterladen und mit einem Tabellenprogramm auswerten, so wie
    später Ihre Labordaten. Die Diagramme zeigen nur Ihre Messpunkte, ohne Ausgleichsgerade und ohne Theoriekurve.
`;

export const runText3b = `
    Für $x^2$ gegen $t$ brauchen Sie den Abstand von der Grenzfläche, die Skala zeigt aber nur die Höhe $h$. Tragen Sie
    für jede Küvette ein, bei welcher Höhe die Grenzfläche liegt. Welche Ihrer Messungen verrät das?
`;

export const runText3c = `
    Bestimmen Sie nun $D$ wie im Protokoll: aus den Steigungen der Geraden für Messung (1) und (2), mit den Werten von $y$
    für $c_0/16$ und $c_0/32$, die Sie selbst aus der Fehlerfunktion ermitteln.
`;


// ── Page 4: Freie Simulation ───────────────────────────────────────────────

export const runText4a = `
    Zum Schluss der ganze Aufbau zum freien Ausprobieren, ohne Vorgaben. Neben Filter, Höhe und Zeitraffer können Sie
    hier auch Größen des Aufbaus verändern: die Breite des Lichtstreifens, wie stark sich die Flüssigkeiten beim
    Schichten vermischen, und wie genau sich die Höhe ablesen lässt. Mit den Schaltern blenden Sie das Profil, die
    Filterniveaus und die Grenzfläche ein. Probieren Sie aus, was jede dieser Größen an der Messung ändert.
`;
