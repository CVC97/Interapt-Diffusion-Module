// ── Page 1: Einführung ─────────────────────────────────────────────────────

export const setupText1a = `
    Wärmeleitung, elektrischer Strom und innere Reibung haben etwas gemeinsam: Eine Größe ist im Raum ungleich verteilt,
    und es entsteht ein Strom, der den Unterschied ausgleicht. Die
    <a data-glossary="diffusion" class="glossary-link">Diffusion</a> ist das Transportphänomen, das sich im Experiment am
    leichtesten beobachten lässt. In diesem Versuch schichten Sie eine Lösung des Farbstoffs Methylenblau über Wasser und
    verfolgen, wie sich der Farbstoff ins Wasser ausbreitet. Daraus prüfen Sie die
    <a data-glossary="ficks-laws" class="glossary-link">Fickschen Gesetze</a> und bestimmen den
    <a data-glossary="diffusion-coefficient" class="glossary-link">Diffusionskoeffizienten</a> $D$.
`;

export const setupText1b = `
    Der Versuch „Diffusion“ mit Zubehör.
`;

export const setupText1c = `
    <strong>Was den Versuch schwierig macht:</strong> Die Diffusion ist langsam. Der ganze Versuch dauert fast zwei Stunden,
    und mit bloßem Auge sehen Sie die Farbgrenze kaum wandern. Gemessen wird außerdem indirekt: Sie messen nicht, wie viel
    Farbstoff an einer Stelle ist, sondern <em>wo</em> eine bestimmte Konzentration liegt. Das Lernmodul geht deshalb in
    Schritten vor: vom einzelnen Teilchen über das Konzentrationsprofil zum Messprinzip, und zum Schluss führen Sie den
    ganzen Versuch einmal virtuell durch.
`;


// ── Page 2: Komponenten ────────────────────────────────────────────────────

export const setupText2a = `
    Eine Quecksilberdampflampe (Hg) beleuchtet einen Spalt. Eine Linse bildet ihn als schmalen, waagerechten
    <strong>Lichtstreifen</strong> durch die Messküvette auf einen
    <a data-glossary="photoresistor" class="glossary-link">Photowiderstand</a> PW ab. Die Küvette steht auf einer
    <strong>Höhenverstellung mit Skala</strong>: Wenn Sie sie verschieben, fällt der Lichtstreifen durch eine andere Höhe
    der Flüssigkeit. Der Photowiderstand ist Teil einer
    <a data-glossary="wheatstone-bridge" class="glossary-link">Wheatstoneschen Messbrücke</a> W aus PW, einem Widerstand $R$,
    einem Potenziometer PO und einem Strommesser (Ampèremeter) A, betrieben mit 10 V. Dazu kommen fünf
    <a data-glossary="grey-filter" class="glossary-link">Graufilter</a>, beschriftet mit den Konzentrationen
    $c/c_0 = 1/2,\\ 1/4,\\ 1/8,\\ 1/16,\\ 1/32$, und zwei Stoppuhren.
`;

export const setupText2b = `
    Ordnen Sie die nummerierten Bauteile in der Skizze zu. Das Foto oben hilft dabei.
`;

export const setupText2c = `
    Versuchsaufbau nach Bild 8.3 des Skripts, schematisch. Der Lichtstreifen fällt durch die Küvette auf den Photowiderstand;
    der Graufilter steht nur beim Abgleich der Brücke im Strahl.
`;

export const setupText2d = `
    <strong>Graufilter:</strong> Ein Graufilter schwächt das Licht gleichmäßig über alle Farben. Jeder der fünf Filter lässt
    so viel Licht durch wie die Küvette an einer Stelle, an der der Farbstoff die aufgedruckte Konzentration hat.
    Er ist also ein Vergleichsmaßstab, kein Teil der Probe.
`;


// ── Page 3: Messprogramm ───────────────────────────────────────────────────

export const setupText3a = `
    Der Versuch besteht aus vier Messungen an zwei Küvetten, mit zwei Stoppuhren:
    <ul>
        <li><strong>Messung (1):</strong> Küvette 1 wird geschichtet, Stoppuhr 1 startet. Sie verfolgen etwa 30 Minuten lang,
            in welcher Höhe die Konzentration $c_0/16$ liegt, mit einer Ablesung alle 30 Sekunden.</li>
        <li><strong>Messung (2):</strong> Dasselbe mit einer zweiten Küvette, Stoppuhr 2 und dem Niveau $c_0/32$.</li>
        <li><strong>Messung (3):</strong> Etwa 40 Minuten nach ihrem Start messen Sie in Küvette 2 das ganze Profil:
            die Höhen aller fünf Filterkonzentrationen.</li>
        <li><strong>Messung (4):</strong> Dasselbe in Küvette 1 nach etwa 100 Minuten.</li>
    </ul>
`;

export const setupText3b = `
    Ablauf der vier Messungen auf der Zeitachse von Stoppuhr 1. Die Zeiten sind ungefähre Richtwerte.
`;

export const setupText3c = `
    <strong>Die Stoppuhren laufen weiter.</strong> Für die Diffusion zählt die Zeit seit dem Schichten. Die Küvette, die
    gerade nicht im Strahl steht, diffundiert ungestört weiter, und ihre Stoppuhr misst diese Zeit.
`;
