export interface SubpageItem {
    label: string;
    route: string;
    queryParams?: Record<string, string>;
}

export interface SegmentDef {
    id: string;
    label: string;
    number?: number;    // marker of a main chapter
    icon?: string;      // SVG path for the marker, in place of a number
    sub?: boolean;      // sub-chapter of the chapter above: an indented row with a dot as its marker
    subpages: SubpageItem[];
}


// The module's single learning path, in order (also the list on the start page).
const STOPWATCH = 'M6 .5h4V2H6zM8 3a6.25 6.25 0 1 0 0 12.5A6.25 6.25 0 0 0 8 3zm0 1.6a4.65 4.65 0 1 1 0 9.3 4.65 4.65 0 0 1 0-9.3zM7.25 6h1.5v3.8h-1.5z';
// a cuvette in a light band: the virtual run
const CUVETTE = 'M5 1h6v13.5a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 5 14.5zm1.5 1.5v6h3v-6zM0 9.25h4v1.5H0zm12 0h4v1.5h-4z';

const sub = (route: string, labels: string[]) =>
    labels.map((label, i) => ({ label: `(${i + 1}/${labels.length}) - ${label}`, route, queryParams: { page: String(i + 1) } }));

export const SEGMENTS: SegmentDef[] = [
    { id: 'p1-setup', label: 'Einstieg: Versuchsaufbau', number: 1,
      subpages: sub('/learning/p1-setup', ['Einführung', 'Komponenten', 'Messprogramm']) },
    { id: 'p2-random-walk', label: 'Diffusion im Teilchenbild', number: 2,
      subpages: sub('/learning/p2-random-walk', ['Brownsche Bewegung', 'Der Nettostrom', 'Wie weit in welcher Zeit?']) },
    { id: 'p3-fick', label: 'Ficksche Gesetze', number: 3,
      subpages: sub('/learning/p3-fick', ['Fluss und Bilanz', 'Die Lösung', 'Das Profil im Zeitverlauf', 'Von der Steigung zu D']) },
    { id: 'p4-bridge', label: 'Messprinzip', number: 4,
      subpages: sub('/learning/p4-bridge', ['Licht und Konzentration', 'Die Messbrücke', 'Abgleichen']) },
    { id: 'p5-measurement', label: 'Messstrategie', icon: STOPWATCH,
      subpages: sub('/learning/p5-measurement', ['Zwei Küvetten, zwei Stoppuhren', 'Das Profil messen']) },
    { id: 'p6-virtual-run', label: 'Virtueller Versuch', icon: CUVETTE,
      subpages: sub('/learning/p6-virtual-run', ['Messung (1) und (2)', 'Messung (3) und (4)', 'Auswerten', 'Freie Simulation']) },
];
