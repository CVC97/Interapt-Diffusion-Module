import * as p1 from '../../features/learning_features/p1-setup/p1-setup-content';
import * as p2 from '../../features/learning_features/p2-random-walk/p2-random-walk-content';
import * as p3 from '../../features/learning_features/p3-fick/p3-fick-content';
import * as p4 from '../../features/learning_features/p4-bridge/p4-bridge-content';
import * as p5 from '../../features/learning_features/p5-measurement/p5-measurement-content';
import * as p6 from '../../features/learning_features/p6-virtual-run/p6-virtual-run-content';

export type TextStyle = 'normal' | 'lamp' | 'glossary';

// Every learning page's blocks in the template's order: the HTML report and marking read the page's text from here.
// 'runTable' is the diffusion module's virtual run (its readings, from VirtualRunService). Simulations aren't in the
// report: a text block before them carries their task.
export type ReportBlock =
    | { type: 'text';     html: string; style?: TextStyle }
    | { type: 'image';    src: string; alt: string; caption?: string }
    | { type: 'question'; questionId: string }
    | { type: 'spoiler';  label: string; html: string }
    | { type: 'runTable' };

export interface PageDefinition {
    route: string;
    page: number;
    title: string;
    subtitle?: string;
    blocks: ReportBlock[];
}

const TIMELINE_ALT = 'Zeitplan der vier Messungen an zwei Küvetten auf der Zeitachse von Stoppuhr 1';

export const PAGE_REGISTRY: PageDefinition[] = [

    // ── 1: Einstieg Versuchsaufbau ────────────────────────────────────────
    {
        route: '/learning/p1-setup', page: 1,
        title: '[1] Einstieg: Versuchsaufbau', subtitle: 'Einführung',
        blocks: [
            { type: 'text', html: p1.setupText1a },
            { type: 'text', html: p1.setupText1c, style: 'lamp' },
            { type: 'question', questionId: 'p1-setup-1-messgroesse' },
        ],
    },
    {
        route: '/learning/p1-setup', page: 2,
        title: '[1] Einstieg: Versuchsaufbau', subtitle: 'Komponenten',
        blocks: [
            { type: 'text', html: p1.setupText2a },
            { type: 'image', src: 'assets/images/p1_setup/versuch.jpg', alt: 'Foto des Versuchs mit Zubehör', caption: p1.setupText1b },
            { type: 'text', html: p1.setupText2b },
            { type: 'image', src: 'assets/images/p1_setup/aufbau_beschriften.svg', alt: 'Schematischer Versuchsaufbau mit sechs nummerierten Bauteilen' },
            { type: 'question', questionId: 'p1-setup-2-aufbau-beschriften' },
            { type: 'image', src: 'assets/images/p1_setup/aufbau.svg', alt: 'Versuchsaufbau, beschriftet', caption: p1.setupText2c },
            { type: 'text', html: p1.setupText2d, style: 'lamp' },
            { type: 'question', questionId: 'p1-setup-3-graufilter' },
        ],
    },
    {
        route: '/learning/p1-setup', page: 3,
        title: '[1] Einstieg: Versuchsaufbau', subtitle: 'Messprogramm',
        blocks: [
            { type: 'text', html: p1.setupText3a },
            { type: 'image', src: 'assets/images/p1_setup/zeitplan.svg', alt: TIMELINE_ALT, caption: p1.setupText3b },
            { type: 'text', html: p1.setupText3c, style: 'lamp' },
            { type: 'question', questionId: 'p1-setup-4-stoppuhr' },
            { type: 'question', questionId: 'p1-setup-5-messprogramm' },
        ],
    },

    // ── 2: Diffusion im Teilchenmodell ──────────────────────────────────────
    {
        route: '/learning/p2-random-walk', page: 1,
        title: '[2] Diffusion im Teilchenmodell', subtitle: 'Brownsche Bewegung',
        blocks: [
            { type: 'text', html: p2.walkText1a },
            { type: 'text', html: p2.walkText1b },
            { type: 'text', html: p2.walkText1c, style: 'lamp' },
            { type: 'question', questionId: 'p2-random-walk-1-antrieb' },
            { type: 'question', questionId: 'p2-random-walk-2-einzelteilchen' },
        ],
    },
    {
        route: '/learning/p2-random-walk', page: 2,
        title: '[2] Diffusion im Teilchenmodell', subtitle: 'Der Nettostrom',
        blocks: [
            { type: 'text', html: p2.walkText2a },
            { type: 'question', questionId: 'p2-random-walk-3-nettostrom' },
            { type: 'text', html: p2.walkText2b, style: 'lamp' },
            { type: 'question', questionId: 'p2-random-walk-4-fick1' },
        ],
    },
    {
        route: '/learning/p2-random-walk', page: 3,
        title: '[2] Diffusion im Teilchenmodell', subtitle: 'Wie weit in welcher Zeit?',
        blocks: [
            { type: 'text', html: p2.walkText3a },
            { type: 'question', questionId: 'p2-random-walk-5-erwartung' },
            { type: 'text', html: p2.walkText3b },
            { type: 'text', html: p2.walkText3c },
            { type: 'question', questionId: 'p2-random-walk-6-wurzel' },
        ],
    },

    // ── 3: Ficksche Gesetze ───────────────────────────────────────────────
    {
        route: '/learning/p3-fick', page: 1,
        title: '[3] Ficksche Gesetze', subtitle: 'Fluss und Bilanz',
        blocks: [
            { type: 'text', html: p3.fickText1a },
            { type: 'image', src: 'assets/images/p3_fick/schicht.svg', alt: 'Bilanz einer dünnen Schicht', caption: p3.fickText1b },
            { type: 'text', html: p3.fickText1c },
            { type: 'question', questionId: 'p3-fick-1-einheit' },
            { type: 'question', questionId: 'p3-fick-2-kruemmung' },
        ],
    },
    {
        route: '/learning/p3-fick', page: 2,
        title: '[3] Ficksche Gesetze', subtitle: 'Die Lösung',
        blocks: [
            { type: 'text', html: p3.fickText2a },
            { type: 'image', src: 'assets/images/p3_fick/erf.svg', alt: 'Graph der Fehlerfunktion', caption: p3.fickText2b },
            { type: 'spoiler', label: 'Wie kommt man auf diese Lösung?', html: p3.fickText2c },
            { type: 'text', html: p3.fickText2d, style: 'lamp' },
            { type: 'question', questionId: 'p3-fick-3-grenzflaeche' },
            { type: 'question', questionId: 'p3-fick-4-symmetrie' },
        ],
    },
    {
        route: '/learning/p3-fick', page: 3,
        title: '[3] Ficksche Gesetze', subtitle: 'Das Profil im Zeitverlauf',
        blocks: [
            { type: 'text', html: p3.fickText3a },
            { type: 'image', src: 'assets/images/p3_fick/profile.svg', alt: 'Konzentrationsprofile zu drei Zeiten', caption: p3.fickText3b },
            { type: 'text', html: p3.fickText3c },
            { type: 'question', questionId: 'p3-fick-5-dehnung' },
            { type: 'question', questionId: 'p3-fick-6-geraden' },
        ],
    },
    {
        route: '/learning/p3-fick', page: 4,
        title: '[3] Ficksche Gesetze', subtitle: 'Von der Steigung zu D',
        blocks: [
            { type: 'text', html: p3.fickText4a },
            { type: 'question', questionId: 'p3-fick-7-y-achtel' },
            { type: 'question', questionId: 'p3-fick-8-d-berechnen' },
            { type: 'text', html: p3.fickText4b },
            { type: 'text', html: p3.fickText4c, style: 'lamp' },
            { type: 'question', questionId: 'p3-fick-9-achsenabschnitt' },
        ],
    },

    // ── Die Messung (unnumbered): p4 is (1/5)–(3/5) ───────────────────────
    {
        route: '/learning/p4-bridge', page: 1,
        title: 'Die Messung', subtitle: 'Licht und Konzentration',
        blocks: [
            { type: 'text', html: p4.bridgeText1a },
            { type: 'question', questionId: 'p4-bridge-1-absorption' },
            { type: 'text', html: p4.bridgeText1b, style: 'lamp' },
            { type: 'question', questionId: 'p4-bridge-2-filter' },
        ],
    },
    {
        route: '/learning/p4-bridge', page: 2,
        title: 'Die Messung', subtitle: 'Die Messbrücke',
        blocks: [
            { type: 'text', html: p4.bridgeText2a },
            { type: 'image', src: 'assets/images/p4_bridge/bruecke.svg', alt: 'Schaltbild der Messbrücke', caption: p4.bridgeText2b },
            { type: 'text', html: p4.bridgeText2c },
            { type: 'question', questionId: 'p4-bridge-3-nullmethode' },
            { type: 'question', questionId: 'p4-bridge-4-zeiger' },
        ],
    },
    {
        route: '/learning/p4-bridge', page: 3,
        title: 'Die Messung', subtitle: 'Abgleichen',
        blocks: [
            { type: 'text', html: p4.bridgeText3a },
            { type: 'question', questionId: 'p4-bridge-5-reihenfolge' },
            { type: 'text', html: p4.bridgeText3b, style: 'lamp' },
        ],
    },

    // ── Die Messung: p5 is (4/5)–(5/5) ────────────────────────────────────
    {
        route: '/learning/p5-measurement', page: 1,
        title: 'Die Messung', subtitle: 'Zwei Küvetten, zwei Stoppuhren',
        blocks: [
            { type: 'text', html: p5.measureText1a },
            { type: 'image', src: 'assets/images/p1_setup/zeitplan.svg', alt: TIMELINE_ALT, caption: p5.measureText1b },
            { type: 'question', questionId: 'p5-measurement-1-reihenfolge' },
            { type: 'text', html: p5.measureText1c, style: 'lamp' },
            { type: 'question', questionId: 'p5-measurement-2-umgang' },
            { type: 'question', questionId: 'p5-measurement-3-ablesen' },
        ],
    },
    {
        route: '/learning/p5-measurement', page: 2,
        title: 'Die Messung', subtitle: 'Das Profil messen',
        blocks: [
            { type: 'text', html: p5.measureText2a },
            { type: 'question', questionId: 'p5-measurement-4-auf-ab' },
            { type: 'question', questionId: 'p5-measurement-5-messzeit' },
            { type: 'text', html: p5.measureText2b },
        ],
    },

    // ── Optional: Virtueller Versuch ──────────────────────────────────────
    {
        route: '/learning/p6-virtual-run', page: 1,
        title: 'Optional: Virtueller Versuch', subtitle: 'Messung (1) und (2)',
        blocks: [
            { type: 'text', html: p6.runText1a },
            { type: 'text', html: p6.runText1b },
        ],
    },
    {
        route: '/learning/p6-virtual-run', page: 2,
        title: 'Optional: Virtueller Versuch', subtitle: 'Messung (3) und (4)',
        blocks: [
            { type: 'text', html: p6.runText2a },
            { type: 'question', questionId: 'p6-virtual-run-1-dauer' },
        ],
    },
    {
        route: '/learning/p6-virtual-run', page: 3,
        title: 'Optional: Virtueller Versuch', subtitle: 'Auswerten',
        blocks: [
            { type: 'text', html: p6.runText3a },
            { type: 'runTable' },
            { type: 'text', html: p6.runText3b },
            { type: 'text', html: p6.runText3c },
            { type: 'question', questionId: 'p6-virtual-run-2-d' },
        ],
    },
    {
        route: '/learning/p6-virtual-run', page: 4,
        title: 'Optional: Virtueller Versuch', subtitle: 'Freie Simulation',
        blocks: [
            { type: 'text', html: p6.runText4a },
        ],
    },
];

export const PAGE_LOOKUP = new Map<string, PageDefinition>(
    PAGE_REGISTRY.map(p => [`${p.route}:${p.page}`, p])
);
