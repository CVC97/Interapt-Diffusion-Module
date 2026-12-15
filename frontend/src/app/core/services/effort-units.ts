// The learning units after which the mental-effort pop-up asks (design_notes.md, section 2). The key is the unit id
// stored in effort_ratings, the route's name (so ratings join page_visits): choose once, never change.
// Module-specific; effort-rating.ts and the dialog are the same in all modules. Only the numbered chapters are rated
// (Carlo, 2026-12-11): not Versuchsaufbau (p1, a guide) and not Die Messung (p4 + p5, unnumbered). The optional virtual
// run (p6) is rated as one unit when taken (decision D4).
export const EFFORT_UNITS: Record<string, string> = {
    'p2-random-walk': 'Diffusion im Teilchenmodell',
    'p3-fick': 'Ficksche Gesetze',
    'p6-virtual-run': 'Virtueller Versuch',
};
