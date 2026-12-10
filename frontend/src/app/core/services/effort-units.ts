// The learning units after which the mental-effort pop-up asks (design_notes.md, section 2). The key is the unit id
// stored in effort_ratings, the route's name (so ratings join page_visits): choose once, never change.
// Module-specific; effort-rating.ts and the dialog are the same in all modules. Versuchsaufbau (p1) and
// Messstrategie (p5) are guides to the experiment and not rated. The virtual run (p6) is rated as one unit: it is this
// module's research question (decision D4 in the plan, to be confirmed by Carlo).
export const EFFORT_UNITS: Record<string, string> = {
    'p2-random-walk': 'Diffusion im Teilchenbild',
    'p3-fick': 'Ficksche Gesetze',
    'p4-bridge': 'Messprinzip',
    'p6-virtual-run': 'Virtueller Versuch',
};
