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
// Die Messung spans two routes (p4 and p5, as precession's Grundlagen spans p2 and p3): routes, question and tracking
// IDs stay, the summary shows p5's pages as 4/5 and 5/5 (PAGE_OFFSETS in summary.service.ts).
const STOPWATCH = 'M6 .5h4V2H6zM8 3a6.25 6.25 0 1 0 0 12.5A6.25 6.25 0 0 0 8 3zm0 1.6a4.65 4.65 0 1 1 0 9.3 4.65 4.65 0 0 1 0-9.3zM7.25 6h1.5v3.8h-1.5z';

const sub = (route: string, labels: string[], offset = 0, total = labels.length) =>
    labels.map((label, i) => ({ label: `(${offset + i + 1}/${total}) - ${label}`, route, queryParams: { page: String(i + 1) } }));

export const SEGMENTS: SegmentDef[] = [
    { id: 'p1-setup', label: 'Einstieg: Versuchsaufbau', number: 1,
      subpages: sub('/learning/p1-setup', ['Einführung', 'Komponenten', 'Messprogramm']) },
    { id: 'p2-random-walk', label: 'Diffusion im Teilchenmodell', number: 2,
      subpages: sub('/learning/p2-random-walk', ['Brownsche Bewegung', 'Der Nettostrom', 'Wie weit in welcher Zeit?']) },
    { id: 'p3-fick', label: 'Ficksche Gesetze', number: 3,
      subpages: sub('/learning/p3-fick', ['Fluss und Bilanz', 'Die Lösung', 'Das Profil im Zeitverlauf', 'Von der Steigung zu D']) },
    { id: 'measurement', label: 'Die Messung', icon: STOPWATCH,
      subpages: [
          ...sub('/learning/p4-bridge', ['Licht und Konzentration', 'Die Messbrücke', 'Abgleichen'], 0, 5),
          ...sub('/learning/p5-measurement', ['Zwei Küvetten, zwei Stoppuhren', 'Das Profil messen'], 3, 5),
      ] },
];

// Off the line (Pohl's "Optionale Vertiefungen"): reached from Die Messung (5/5) and the Abschluss; in the nav only
// while open, or in dev mode. Not on the start page's list.
export const OPTIONAL_SEGMENTS: SegmentDef[] = [
    { id: 'p6-virtual-run', label: 'Virtueller Versuch',
      subpages: sub('/learning/p6-virtual-run', ['Messung (1) und (2)', 'Messung (3) und (4)', 'Auswerten', 'Freie Simulation']) },
];
