// ── Page 1: Licht und Konzentration ────────────────────────────────────────

export const bridgeText1a = `
    Methylenblau absorbiert Licht: Je mehr Farbstoff der Lichtstreifen auf seinem Weg durch die Küvette trifft, desto
    weniger Licht kommt hinten an. Jede dünne Lage der Lösung schluckt denselben Bruchteil des Lichts, das sie erreicht.
    Deshalb nimmt die durchgelassene Lichtstärke nicht linear, sondern exponentiell mit der Konzentration ab
    (<a data-glossary="absorption" class="glossary-link">Lambert-Beer</a>). Für die Messung ist nur wichtig: Mehr
    Farbstoff bedeutet weniger Licht, und zu jeder Konzentration gehört genau eine Lichtstärke.<br><br>
    Der Lichtstreifen ist schmal und waagerecht. Er durchquert die Küvette also in einer bestimmten Höhe, und das Licht,
    das ankommt, sagt etwas über die Konzentration in dieser Höhe.
`;

export const bridgeText1b = `
    <strong>Graufilter als Vergleich:</strong> Ein Graufilter für $c_0/8$ schwächt das Licht genauso stark wie eine
    Lösung der Konzentration $c_0/8$ in der Küvette. Der Filter steht für eine Konzentration, ohne dass man ihre
    Lichtdurchlässigkeit kennen muss. Achtung: Er lässt nicht ein Achtel des Lichts durch.
`;


// ── Page 2: Die Messbrücke ─────────────────────────────────────────────────

export const bridgeText2a = `
    Der <a data-glossary="photoresistor" class="glossary-link">Photowiderstand</a> PW hat einen umso kleineren Widerstand,
    je mehr Licht auf ihn fällt. Er sitzt in einer
    <a data-glossary="wheatstone-bridge" class="glossary-link">Wheatstoneschen Messbrücke</a>: zwei Spannungsteiler an
    derselben Spannung, oben PW und der feste Widerstand $R$, unten die beiden Teile des Potenziometers PO. Der
    Strommesser A verbindet die beiden Mittelpunkte. Er zeigt keinen Strom, wenn beide Spannungsteiler die Spannung
    im selben Verhältnis teilen:
    $$\\frac{R}{R_\\mathrm{PW}} = \\frac{R_\\mathrm{PO,1}}{R_\\mathrm{PO,2}}.$$
`;

export const bridgeText2b = `
    Die Messbrücke W: Photowiderstand PW und Widerstand $R$ oben, Potenziometer PO unten, Strommesser A dazwischen.
`;

export const bridgeText2c = `
    <strong>Die <a data-glossary="null-method" class="glossary-link">Nullmethode</a>:</strong>
    <ol>
        <li>Graufilter in den Strahl, Potenziometer so einstellen, dass der Strommesser null zeigt. Damit ist die Brücke auf
            die Lichtstärke dieses Filters „geeicht“.</li>
        <li>Filter heraus, Küvette verschieben, bis der Strommesser wieder null zeigt.</li>
    </ol>
    Dann fällt auf PW wieder dieselbe Lichtstärke wie mit dem Filter, also liegt der Lichtstreifen in Farbstoff genau der
    Konzentration des Filters. Wie der Widerstand von PW von der Lichtstärke abhängt, spielt dabei keine Rolle: Es wird nur
    festgestellt, dass zweimal <em>dasselbe</em> Licht ankommt. Der Ausschlag des Zeigers ist nur eine Richtungsangabe,
    kein Messwert.
`;


// ── Page 3: Abgleichen ─────────────────────────────────────────────────────

export const bridgeText3a = `
    <strong>Aufgabe:</strong> In der Simulation ist das Profil 20 Minuten nach dem Schichten eingefroren. Links sehen Sie
    die Küvette im Lichtstreifen; der Lichtstreifen bleibt fest, die Küvette bewegt sich mit der Höhenverstellung. Rechts
    ist der Strommesser.
    <ol>
        <li>Wählen Sie einen Graufilter. Die Simulation gleicht die Brücke dann mit diesem Filter ab (Schritt 1 oben).</li>
        <li>Verschieben Sie die Küvette mit dem Regler „Höhe“ (und den Tasten − und + für feine Schritte), bis der Zeiger im
            grauen Bereich um die Null steht.</li>
        <li>Wiederholen Sie das mit mindestens einem anderen Filter. Schalten Sie danach „Profil zeigen“ ein.</li>
    </ol>
`;

export const bridgeText3b = `
    <strong>Beobachtung:</strong> Die Nullstellung für $c_0/2$ liegt genau an der ursprünglichen Grenzfläche, zu jeder Zeit.
    Im Labor ist sie deshalb der natürliche Nullpunkt für die Höhe $u$: Die Skala der Höhenverstellung hat ihren Nullpunkt
    irgendwo, die Grenzfläche aber markiert das Niveau $c_0/2$.
`;
