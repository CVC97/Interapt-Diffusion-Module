import { Type } from '@angular/core';

import { Absorption } from '../glossary_features/absorption/absorption';
import { BrownianMotion } from '../glossary_features/brownian-motion/brownian-motion';
import { Concentration } from '../glossary_features/concentration/concentration';
import { ContinuityEquation } from '../glossary_features/continuity-equation/continuity-equation';
import { Diffusion } from '../glossary_features/diffusion/diffusion';
import { DiffusionCoefficient } from '../glossary_features/diffusion-coefficient/diffusion-coefficient';
import { DiffusionLength } from '../glossary_features/diffusion-length/diffusion-length';
import { ErrorFunction } from '../glossary_features/error-function/error-function';
import { FicksLaws } from '../glossary_features/ficks-laws/ficks-laws';
import { GreyFilter } from '../glossary_features/grey-filter/grey-filter';
import { NullMethod } from '../glossary_features/null-method/null-method';
import { Photoresistor } from '../glossary_features/photoresistor/photoresistor';
import { RandomWalk } from '../glossary_features/random-walk/random-walk';
import { WheatstoneBridge } from '../glossary_features/wheatstone-bridge/wheatstone-bridge';



// One entry per glossary term: the overlay's list and term view, the term routes (/glossary/<slug>) and the
// links in the content (data-glossary="<slug>") all read this list. A new term goes here and nowhere else.
export interface GlossaryTerm {
    slug: string;
    title: string;
    definition: string;     // the short text on the list's card
    component: Type<unknown>;
}



// in the list's order (alphabetical by title)
export const GLOSSARY_TERMS: readonly GlossaryTerm[] = [
    {
        slug: 'absorption',
        title: 'Absorption (Lambert-Beer)',
        definition: 'Eine gefärbte Lösung schwächt Licht, das sie durchquert. Nach Lambert-Beer nimmt die durchgelassene Lichtstärke exponentiell mit Konzentration und Schichtdicke ab: Mehr Farbstoff bedeutet weniger Licht.',
        component: Absorption,
    },
    {
        slug: 'brownian-motion',
        title: 'Brownsche Bewegung',
        definition: 'Die regellose Zitterbewegung kleiner Teilchen in einer Flüssigkeit oder einem Gas. Sie entsteht durch die ständigen Stöße der Moleküle und ist die Ursache der Diffusion.',
        component: BrownianMotion,
    },
    {
        slug: 'diffusion',
        title: 'Diffusion',
        definition: 'Der Transport eines Stoffs durch die zufällige Bewegung seiner Teilchen. Ohne jede Kraft entsteht ein Nettostrom von hoher zu niedriger Konzentration, bis die Verteilung gleichmäßig ist.',
        component: Diffusion,
    },
    {
        slug: 'diffusion-coefficient',
        title: 'Diffusionskoeffizient',
        definition: 'Die Größe D gibt an, wie schnell sich ein Stoff durch Diffusion ausbreitet, Einheit m²/s. Bei einer Zufallsbewegung in einer Richtung gilt ⟨Δx²⟩ = 2Dt.',
        component: DiffusionCoefficient,
    },
    {
        slug: 'diffusion-length',
        title: 'Diffusionslänge',
        definition: 'Die typische Strecke, über die sich ein Stoff in der Zeit t durch Diffusion ausbreitet, etwa √(2Dt). Sie wächst mit der Wurzel der Zeit: Für die doppelte Strecke braucht es die vierfache Zeit.',
        component: DiffusionLength,
    },
    {
        slug: 'error-function',
        title: 'Fehlerfunktion (erf)',
        definition: 'Die Gaußsche Fehlerfunktion erf(y) ist die Fläche unter einer Glockenkurve von 0 bis y, normiert so, dass sie gegen 1 strebt. Sie beschreibt das Profil zweier überschichteter Flüssigkeiten.',
        component: ErrorFunction,
    },
    {
        slug: 'ficks-laws',
        title: 'Ficksche Gesetze',
        definition: 'Das 1. Ficksche Gesetz: Der Diffusionsstrom ist proportional zum Konzentrationsgefälle, j = −D ∂c/∂x. Das 2.: Die Konzentration ändert sich mit der Krümmung des Profils, ∂c/∂t = D ∂²c/∂x².',
        component: FicksLaws,
    },
    {
        slug: 'grey-filter',
        title: 'Graufilter',
        definition: 'Ein Filter, der Licht aller Farben gleich stark abschwächt. Im Versuch schwächt jeder der fünf Filter das Licht so wie Farbstoff einer bestimmten Konzentration und dient als Vergleich beim Abgleich der Brücke.',
        component: GreyFilter,
    },
    {
        slug: 'continuity-equation',
        title: 'Kontinuitätsgleichung',
        definition: 'Die Bilanz für eine Größe, die weder entsteht noch verschwindet: Die Konzentration an einem Ort ändert sich nur durch das, was hinein- und hinausströmt, ∂c/∂t = −∂j/∂x.',
        component: ContinuityEquation,
    },
    {
        slug: 'concentration',
        title: 'Konzentration',
        definition: 'Die Menge eines gelösten Stoffs pro Volumen. Im Versuch wird sie relativ zur Ausgangskonzentration c₀ der Farbstofflösung angegeben, als c/c₀ zwischen 0 und 1.',
        component: Concentration,
    },
    {
        slug: 'null-method',
        title: 'Nullmethode (Abgleich)',
        definition: 'Ein Messverfahren, bei dem eine Größe mit einer bekannten Vergleichsgröße so lange abgestimmt wird, bis ein Anzeigegerät null zeigt. Die Kennlinie des Anzeigegeräts geht dabei nicht ein.',
        component: NullMethod,
    },
    {
        slug: 'photoresistor',
        title: 'Photowiderstand',
        definition: 'Ein Halbleiterbauteil, dessen elektrischer Widerstand mit zunehmender Beleuchtung abnimmt. Licht erzeugt darin bewegliche Ladungsträger.',
        component: Photoresistor,
    },
    {
        slug: 'wheatstone-bridge',
        title: 'Wheatstonesche Messbrücke',
        definition: 'Eine Schaltung aus zwei Spannungsteilern an derselben Spannung, zwischen deren Mittelpunkten ein Strommesser liegt. Er zeigt null, wenn beide Teiler im selben Verhältnis teilen.',
        component: WheatstoneBridge,
    },
    {
        slug: 'random-walk',
        title: 'Zufallsbewegung (Random Walk)',
        definition: 'Eine Bewegung aus vielen Schritten in zufälliger Richtung, jeder unabhängig vom vorigen. Die typische Entfernung vom Start wächst nicht mit der Zahl der Schritte, sondern mit ihrer Wurzel.',
        component: RandomWalk,
    },
];

export function glossaryTerm(slug: string): GlossaryTerm | undefined {
    return GLOSSARY_TERMS.find(t => t.slug === slug);
}
