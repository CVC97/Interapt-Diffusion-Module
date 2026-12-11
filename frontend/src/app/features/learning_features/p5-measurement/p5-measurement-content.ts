// ── Page 1: Zwei Küvetten, zwei Stoppuhren ─────────────────────────────────

export const measureText1a = `
    Der Ablauf in der Reihenfolge des Skripts:
    <ol>
        <li><strong>Strahlengang justieren.</strong> Den Spalt mit größter Lichtstärke auf den Photowiderstand abbilden; die
            größte Lichtstärke finden Sie mit der Brücke ohne Küvette und ohne Filter. Dann den Filter $c_0/16$ in den Strahl
            und die Brücke auf null abgleichen.</li>
        <li><strong>Messung (1).</strong> Küvette 1 zu drei Vierteln mit Wasser füllen und vorsichtig Methylenblaulösung der
            Konzentration $c_0$ darüber schichten. Stoppuhr 1 starten, die Küvette in den Strahl bringen und die Höhe der
            Zone $c_0/16$ verfolgen: alle 30 Sekunden die Küvette nachstellen, bis der Zeiger null zeigt, und Zeit und Höhe
            notieren, insgesamt etwa 30 Minuten. Stoppuhr 1 läuft danach weiter.</li>
        <li><strong>Messung (2).</strong> Küvette 1 vorsichtig beiseitestellen. Die Brücke mit dem Filter $c_0/32$ abgleichen,
            dann Küvette 2 schichten, Stoppuhr 2 starten und die Zone $c_0/32$ ebenso etwa 30 Minuten verfolgen.</li>
    </ol>
`;

export const measureText1b = `
    Der Zeitplan aus dem ersten Kapitel: Stoppuhr 1 läuft ab dem Schichten von Küvette 1, Stoppuhr 2 ab dem Schichten
    von Küvette 2.
`;

export const measureText1c = `
    <strong>Was die Diffusion stört:</strong> Jede Strömung in der Küvette transportiert Farbstoff zusätzlich und viel
    schneller als die Diffusion. Schichten Sie langsam, zum Beispiel an der Glaswand entlang, damit sich die Flüssigkeiten
    nicht verwirbeln. Stellen Sie eine Küvette beiseite, ohne sie anzustoßen oder zu kippen, und halten Sie sie nicht
    länger als nötig in der warmen Hand.
`;


// ── Page 2: Das Profil messen ──────────────────────────────────────────────

export const measureText2a = `
    <strong>Messung (3)</strong> folgt etwa 40 Minuten nach dem Start von Küvette 2, an Küvette 2; <strong>Messung (4)</strong>
    nach etwa 100 Minuten an Küvette 1. Bei beiden gleichen Sie die Brücke nacheinander mit jedem der fünf Filter ab und
    suchen jeweils die Nullstellung. Das Skript verlangt 10 Messwerte, „jeweils ein Messwert für auf- bzw. absteigende
    Konzentration“: Die Reihe läuft von $c_0/2$ bis $c_0/32$ und wieder zurück. (Wie die Reihe im Labor genau läuft, sagt
    Ihnen die Betreuung.)<br><br>
    Notieren Sie auch, <strong>wann die Reihe beginnt und endet</strong>. Jeder Filterwechsel und jeder neue Abgleich kostet
    Zeit, und währenddessen diffundiert der Farbstoff weiter.
`;

export const measureText2b = `
    Was die Dauer der Reihe für Ihr Ergebnis bedeutet, ist Teil Ihrer Auswertung (Auswertung 3 im Skript).
`;

// the offer of the optional virtual run (not in the report: it is a way, not content)
export const measureText2c = `
    Wenn Sie möchten, können Sie den ganzen Versuch vorab einmal virtuell durchführen: Sie messen mit simulierten Daten
    wie im Labor und werten Ihre Messwerte selbst aus. Für den Versuch brauchen Sie das nicht. Mit „Weiter zum Abschluss“
    ist das Lernmodul beendet, und auch vom Abschluss aus können Sie den virtuellen Versuch später noch öffnen.
`;
