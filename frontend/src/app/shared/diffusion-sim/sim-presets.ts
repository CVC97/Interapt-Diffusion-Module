// One entry per simulation embed: what it shows, its start values, the controls the page offers and the rule that
// releases its "Weiter" button. Precession's panel rules apply (design_notes.md, section 5): one learning target per
// embed, helpers off unless the target needs them, at most three controls that change the experiment, parameters as
// sliders, switches only for helpers, Pause always, Zurücksetzen where there is something to reset, a greyed-out gate.
// Every preset sets every helper flag explicitly (a test checks it). Values and reasons per page: section 6.

import { FILTERS, LAB } from './lab-values';
import { Reading } from './run-engine';

/** the canvases an embed can show */
export type SimView =
    | 'dots'        // the cuvette's dye as dots doing a random walk (x vertical)
    | 'cuvette'     // the cuvette with its dye as a shade, the light band and the height scale
    | 'profile'     // c/c₀ against x, beside the cuvette on the same vertical scale
    | 'meter'       // the bridge's ammeter
    | 'msd'         // ⟨Δx²⟩ against t, points only
    | 'erf'         // c/c₀ against x horizontally (Bild 8.2's orientation), with a level marker
    | 'x2t';        // x² of the marked level against t, points only

export type SimMode = 'walk' | 'profile' | 'bridge' | 'run' | 'free';

export const SIM_HELPERS = ['trace', 'counter', 'profile', 'levels', 'interface'] as const;
export type SimHelper = typeof SIM_HELPERS[number];
export type SimShow = Record<SimHelper, boolean>;

export const HIDE_ALL: SimShow = { trace: false, counter: false, profile: false, levels: false, interface: false };

export type SimSliderKey = 'timeScale' | 'timeMin' | 'level' | 'filter' | 'height' | 'bandWidth' | 'delta' | 'resolution';

export interface SimValues {
    timeScale: number;          // Zeitraffer, ×
    timeMin: number;            // p3: the profile's time, min
    level: number;              // p3: index into the preset's levels
    filter: number;             // index into FILTERS
    height: number;             // mm on the height scale
    bandWidth: number;          // mm
    delta: number;              // layering disturbance, mm
    resolution: number;         // mm
}

export type SimButtonAction = 'record' | 'switchCuvette';

// label: HTML (sub/sup only, no MathJax: the panel updates every frame). 'list' sliders show the label of the value at
// their index (filters, levels). Height sliders get two step buttons (one reading step) for fine positioning.
export type SimControl =
    | { kind: 'slider'; key: SimSliderKey; label: string; unit: string; min: number; max: number; step: number; list?: string[] }
    | { kind: 'switch'; show: SimHelper; label: string }
    | { kind: 'button'; label: string; action: SimButtonAction };

/** what the gates read; one object per embed, kept while the page is open */
export interface SimProgress {
    simTime: number;            // s simulated since the embed opened (walk)
    maxTimeMin: number;         // profile: the latest time reached
    levelPoints: Map<number, number>;   // profile: points recorded per level index
    nulled: Set<number>;        // bridge: filters on which the needle was brought to zero
    readings: Reading[];        // run: the student's readings
}

export interface SimEmbedConfig {
    id: string;
    page: string;               // route + sub-page the embed sits on
    learningTarget: string;     // dev note
    mode: SimMode;
    views: SimView[];
    values: SimValues;
    show: SimShow;
    controls: SimControl[];
    levels?: number[];          // profile: the levels the marker can take (never beyond c₀/8: spoiler rule 2)
    frozenAt?: number;          // bridge: the profile's time, s
    runPage?: 1 | 2;            // run: which measurements the readings belong to (VirtualRunService.measurementFor)
    gate?: (p: SimProgress) => boolean;
    gateHint?: string;
    free?: boolean;             // free experimenting: every parameter, no limit on the number of controls, no gate
}

/** |needle| at or below this counts as nulled (the dial's zero zone) */
export const NULL_ZONE = 0.12;

const START: SimValues = {
    timeScale: 60, timeMin: 0, level: 0, filter: 3, height: 29, bandWidth: LAB.bandWidth, delta: LAB.layeringDelta,
    resolution: LAB.readResolution,
};

const filterLabels = FILTERS.map(c => `c<sub>0</sub>/${Math.round(1 / c)}`);
const FILTER_SLIDER: SimControl = { kind: 'slider', key: 'filter', label: 'Graufilter', unit: '', min: 0, max: FILTERS.length - 1, step: 1, list: filterLabels };
const RUN_HEIGHT: SimControl = { kind: 'slider', key: 'height', label: 'Höhe', unit: 'mm', min: 10, max: 45, step: LAB.readResolution };
const ZEITRAFFER_RUN: SimControl = { kind: 'slider', key: 'timeScale', label: 'Zeitraffer', unit: '×', min: 1, max: 60, step: 1 };
const ZEITRAFFER_WALK: SimControl = { kind: 'slider', key: 'timeScale', label: 'Zeitraffer', unit: '×', min: 10, max: 600, step: 10 };

const MIN = 60;
const count = (readings: Reading[], m: number) => readings.filter(r => r.measurement === m).length;
const fullSeries = (readings: Reading[], m: number) =>
    FILTERS.every(c => readings.filter(r => r.measurement === m && r.filter === c).length >= 2);

/** the levels p3's marker can take: c₀/2, c₀/4, c₀/8 and no further (spoiler rule 2) */
export const PROFILE_LEVELS = [1 / 2, 1 / 4, 1 / 8];

export const SIM_PRESETS: Record<string, SimEmbedConfig> = {
    'p2-walk': {
        id: 'p2-walk',
        page: '/learning/p2-random-walk?page=1',
        learningTarget: 'Zufällige Bewegung ohne Kraft: jedes Teilchen springt unabhängig von den anderen, nach oben so oft wie nach unten.',
        mode: 'walk',
        views: ['dots'],
        values: { ...START },
        show: { ...HIDE_ALL },
        controls: [ZEITRAFFER_WALK, { kind: 'switch', show: 'trace', label: 'Teilchen verfolgen' }],
        gate: p => p.simTime >= 10 * MIN,
        gateHint: 'Weiter geht es, sobald in der Simulation 10 Minuten vergangen sind.',
    },
    'p2-flow': {
        id: 'p2-flow',
        page: '/learning/p2-random-walk?page=2',
        learningTarget: 'Nettostrom ohne Kraft: an der Grenzfläche gehen mehr Teilchen nach unten als nach oben, weil oben mehr sind.',
        mode: 'walk',
        views: ['dots'],
        values: { ...START },
        show: { ...HIDE_ALL, counter: true },
        controls: [ZEITRAFFER_WALK, { kind: 'switch', show: 'trace', label: 'Teilchen verfolgen' }, { kind: 'switch', show: 'counter', label: 'Zähler' }],
        gate: p => p.simTime >= 10 * MIN,
        gateHint: 'Weiter geht es, sobald in der Simulation 10 Minuten vergangen sind.',
    },
    'p2-spread': {
        id: 'p2-spread',
        page: '/learning/p2-random-walk?page=3',
        learningTarget: 'Die Ausbreitung wächst mit √t: ⟨Δx²⟩ steigt linear mit t.',
        mode: 'walk',
        views: ['dots', 'msd'],
        values: { ...START },
        show: { ...HIDE_ALL },
        controls: [ZEITRAFFER_WALK],
        gate: p => p.simTime >= 30 * MIN,
        gateHint: 'Weiter geht es, sobald in der Simulation 30 Minuten vergangen sind.',
    },
    'p3-profile': {
        id: 'p3-profile',
        page: '/learning/p3-fick?page=3',
        learningTarget: 'Jedes Niveau wandert ∝ √t, c₀/2 bleibt an der Grenzfläche, das Profil wird nur gestreckt.',
        mode: 'profile',
        views: ['erf', 'x2t'],
        values: { ...START, level: 1 },
        show: { ...HIDE_ALL },
        levels: PROFILE_LEVELS,
        controls: [
            { kind: 'slider', key: 'timeMin', label: 'Zeit', unit: 'min', min: 0, max: 100, step: 1 },
            { kind: 'slider', key: 'level', label: 'Niveau', unit: '', min: 0, max: PROFILE_LEVELS.length - 1, step: 1, list: PROFILE_LEVELS.map(c => `c<sub>0</sub>/${Math.round(1 / c)}`) },
        ],
        gate: p => p.maxTimeMin >= 60 && [...p.levelPoints.values()].filter(n => n >= 5).length >= 2,
        gateHint: 'Weiter geht es, sobald Sie mindestens zwei Niveaus beobachtet haben und die Zeit 60 Minuten überschritten hat.',
    },
    'p4-bridge': {
        id: 'p4-bridge',
        page: '/learning/p4-bridge?page=3',
        learningTarget: 'Die Nullmethode: Abgleich mit dem Graufilter, dann die Küvette verschieben, bis der Zeiger wieder auf null steht.',
        mode: 'bridge',
        views: ['cuvette', 'profile', 'meter'],
        values: { ...START, filter: 0, height: 29 },
        show: { ...HIDE_ALL },
        frozenAt: 20 * MIN,
        controls: [
            FILTER_SLIDER,
            { kind: 'slider', key: 'height', label: 'Höhe', unit: 'mm', min: 20, max: 32, step: LAB.readResolution },
            { kind: 'switch', show: 'profile', label: 'Profil zeigen' },
        ],
        gate: p => p.nulled.size >= 2,
        gateHint: 'Weiter geht es, sobald Sie für zwei Graufilter den Zeiger auf null gebracht haben.',
    },
    'p6-run-1': {
        id: 'p6-run-1',
        page: '/learning/p6-virtual-run?page=1',
        learningTarget: 'Messung (1) und (2) wie im Labor: Abgleich auf c₀/16, Küvette 1 verfolgen; Abgleich auf c₀/32, Küvette 2 füllen und verfolgen.',
        mode: 'run',
        views: ['cuvette', 'meter'],
        values: { ...START, timeScale: 20 },
        show: { ...HIDE_ALL },
        runPage: 1,
        controls: [
            ZEITRAFFER_RUN, FILTER_SLIDER, RUN_HEIGHT,
            { kind: 'button', label: 'Messwert notieren', action: 'record' },
            { kind: 'button', label: 'Küvette wechseln', action: 'switchCuvette' },
        ],
        gate: p => count(p.readings, 1) >= 8 && count(p.readings, 2) >= 8,
        gateHint: 'Weiter geht es, sobald Sie in Messung (1) und in Messung (2) je mindestens 8 Messwerte notiert haben.',
    },
    'p6-run-2': {
        id: 'p6-run-2',
        page: '/learning/p6-virtual-run?page=2',
        learningTarget: 'Messung (3) und (4): das Profil bei etwa fester Zeit, jeder Filter einmal ab- und einmal aufsteigend.',
        mode: 'run',
        views: ['cuvette', 'meter'],
        values: { ...START, timeScale: 20 },
        show: { ...HIDE_ALL },
        runPage: 2,
        controls: [
            ZEITRAFFER_RUN, FILTER_SLIDER, RUN_HEIGHT,
            { kind: 'button', label: 'Messwert notieren', action: 'record' },
            { kind: 'button', label: 'Küvette wechseln', action: 'switchCuvette' },
        ],
        gate: p => fullSeries(p.readings, 3) && fullSeries(p.readings, 4),
        gateHint: 'Weiter geht es, sobald Sie in Messung (3) und in Messung (4) jeden Graufilter mindestens zweimal gemessen haben.',
    },
    'p6-free': {
        id: 'p6-free',
        page: '/learning/p6-virtual-run?page=4',
        learningTarget: 'Freies Experimentieren mit allen Größen des Aufbaus, ohne Vorgabe.',
        mode: 'free',
        free: true,
        views: ['cuvette', 'profile', 'meter'],
        values: { ...START, timeScale: 20 },
        show: { ...HIDE_ALL },
        controls: [
            ZEITRAFFER_RUN, FILTER_SLIDER, RUN_HEIGHT,
            { kind: 'slider', key: 'bandWidth', label: 'Breite des Lichtstreifens', unit: 'mm', min: 0.05, max: 2, step: 0.05 },
            { kind: 'slider', key: 'delta', label: 'Störung beim Schichten', unit: 'mm', min: 0, max: 1, step: 0.05 },
            { kind: 'slider', key: 'resolution', label: 'Ablesegenauigkeit', unit: 'mm', min: 0.01, max: 0.5, step: 0.01 },
            { kind: 'switch', show: 'profile', label: 'Profil zeigen' },
            { kind: 'switch', show: 'levels', label: 'Filterniveaus' },
            { kind: 'switch', show: 'interface', label: 'Grenzfläche' },
        ],
    },
};

/** controls that change the experiment (sliders and buttons); helper switches don't count */
export function experimentControls(config: SimEmbedConfig): SimControl[] {
    return config.controls.filter(c => c.kind !== 'switch');
}
