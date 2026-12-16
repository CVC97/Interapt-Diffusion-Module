# Design notes — Lernmodul „Diffusion"

What was built and why: the decisions behind the module and its simulation, for anyone (or any Claude session) who extends it. **How to** run, deploy and extend it is in `README.md`. The plan it follows is `../interapt-portal/roadmaps/08-diffusion.md`, and **why** this experiment gets a module is in `../interapt-portal/roadmaps.md` (section 4, *8 Diffusion*). This file takes over the plan's section 4 (decisions).

Built with Claude for Carlo (physics education group, Göttingen), 2026-12-10, from a copy of the precession module's files (not its history), as the plan's section 8.1 says.


## 1 Status (2026-12-10)

Phases 1–5 of the plan are built and tested locally (unit tests; the module in headless Chrome in CVC light and dark, M, Classic and Barbie, at 1280 px and phone width; a virtual run driven end to end in the browser). **Not done:** phase 0 (Carlo's decisions D1–D10 and the lab facts L1–L9: section 6 lists how each was settled for now), tracking against the local database (MySQL wasn't running), phase 6 (hidden deploy; the repository has no remote yet) and the release. Four chapters on the line (three numbered, Die Messung over two routes) and the optional Virtueller Versuch, on six routes with 19 sub-pages, 32 retryable questions, 14 glossary terms, 8 simulation embeds.

**Not released:** no card in the portal's `index.html`, `modul: ""` stays in `index-m.html`; reachable at `/diffusion/` and as `login/?next=diffusion` (the login page lists it under `MODULES`, devPort 4202).


## 2 Concept

### Decisions

| Decision | Why |
|---|---|
| **One linear path, no strands, no decision pages, no scored tests** (as precession; D10 as recommended) | The module's research question is the virtual run, not adaptivity, which stays Pohl's. Tests without decision pages would only be a shortcut. |
| **Built from a copy of the precession module** | Precession has the linear nav, the start page, the Abschluss with Offene Stellen and no test code paths. Copied code is not modernised (section 7 lists the few places that had to change). |
| **A canvas simulation in Angular, no Unity** | Nothing here is 3D. A canvas sim deploys with the module (no sim release, no `sim.version`, no iframe) and is unit-tested in TypeScript. |
| **A pure model, a pure measurement engine, a component that only draws** | `diffusion-model.ts` (physics) and `run-engine.ts` (the lab's procedure) have no Angular and no canvas; the pictures and the virtual run's data come from the same functions, and the tests check the physics directly. |
| **One component, one preset per embed** (precession's pattern) | `SIM_PRESETS` holds each embed's views, start values, controls and gate. Precession's panel rules hold (section 4.3), with the two exceptions written there. |
| **The virtual run is an optional chapter, off the line** (p6; Carlo, 2026-12-11; it was the last chapter of the line before) | The students do the whole measurement in the lab; doing it again digitally beforehand goes beyond the preparation, and the lab should keep something for itself. So the line ends at Die Messung (5/5) → Abschluss. The run is offered only on Die Messung (5/5), quietly, above „Weiter zum Abschluss“; the Abschluss no longer offers it (Carlo, 2026-12-16: out of place there). Later, e.g. before the lab day, it is reached through Die Messung (5/5). The look is the log-in page's guest block (Carlo, 2026-12-14; a card with a headline and a main button before): between two thin lines a muted text and, below it on the right, the grey button, as wide as „Weiter“ (`.optional-offer` in `styles.css`, the same in Pohl), so an extra never outranks „Weiter“. In the nav it is Pohl's pattern: a quiet „Optional“ headline below the Abschluss, a row without marker and off the line, shown only while open (or in dev mode); not on the start page's list. Consequences: fewer and self-selected data for the virtual run (D4), and the error-source exploration (`p6-free`, D2) and the analysis practice (Auswerten, the number question) are no longer on every student's way. |
| **Fewer chapters: Messprinzip and Messstrategie are one unnumbered chapter, „Die Messung“** (Carlo, 2026-12-11) | Precession's „fewer chapters in the nav, same routes“: one segment over `p4-bridge` (1/5–3/5) and `p5-measurement` (4/5–5/5) with the stopwatch. Routes, question and tracking IDs stay; the summary shows p5's pages as 4/5 and 5/5 (`PAGE_OFFSETS`), and `segmentFromUrl()` finds a segment by any of its routes. Not sub-chapters (`sub`): those hang under a parent chapter with pages of its own, and two indented rows would still read as two chapters. |
| **x vertical in the linked views, horizontal in p3's profile and the analysis plots** (D7 as recommended) | In the lab x is a height: the cuvette and its profile share one vertical scale. Bild 8.2 and the Auswertung plot c over x horizontally. |
| **The cuvette moves, the light band stays** | As in the lab: the height adjustment moves the cuvette through a fixed band. A larger height reading lifts the cuvette, so the band passes deeper into the water; the scale moves with the cuvette and is read at the band. |
| **One dye colour everywhere** (`DYE`, rgb(38, 64, 214)) | Colour means quantity. A methylene-blue tone distinct from the UI's navy and blues; filter levels, fluxes and the needle are graphite, the light is the lamp's yellow. |
| **The canvases stay light in every design and theme** | Like the figures (white plate). The panel follows the theme. |
| **A base class for the learning pages** (`learning-page.ts`) and **a question block** (`question-block`) | Precession repeats sub-page handling, MathJax, link clicks, tracking and the effort pop-up in every page component, and ten input bindings per question. New code, so the "don't refactor copied code" rule doesn't stop it; the shared files stay as they were. Portable to the other modules if wanted. |
| **Terms: „Teilchenmodell“, „Gauß-Funktion“, „Fehlerfunktion“** (Carlo, 2026-12-14) | Not „Teilchenbild“ (also the counterpart of „Wellenbild“) and not „Glockenkurve“ (names only the shape). „Gaußsche Fehlerfunktion“ at the first mention and in the glossary, then only „Fehlerfunktion“, so the two names aren't mixed up; p3 (2/4) says once how they differ. „Normalverteilung“ is no synonym: it is the normalised Gauß-Funktion read as a probability density. |
| **Never spoil the Auswertung** | Section 2.2. Checked by tests (`learning-question-feedback.spec.ts`, `sim-presets.spec.ts`). |

### Spoiler rules (the plan's section 7, D1 and D2 as recommended)

1. **No D readout, no fit line, no slope number** in text, panel, plot or feedback. The script's „D ≈ 4·10⁻¹⁰ m²/s“ is quoted once, in the glossary, as the script quotes it. The analysis plots (`points-plot`) and the simulation's charts draw points only.
2. **y only for c₀/4 and c₀/8.** The worked example uses c₀/4 (y ≈ 0.48), the exercise c₀/8 (y ≈ 0.81). p3's level slider stops at c₀/8. `erfInv` exists only inside the model. A test rejects any string with the values for c₀/16 or c₀/32 (1.085, 1.317, 4.71, 6.94, erf = 0.875 or 0.9375).
3. **No finished Auswertung-1 figure**: Bild 8.2a is redrawn as profiles only, without the paths of measurements (1)–(4).
4. **Auswertung 3's error is not computed.** p5 explains why the series runs both ways and why its duration is noted; the virtual run shows that a series takes minutes (each filter change costs lab time). What that does to the result is left to the protocol.
5. **The Bemerkungen's „größte Fehlerquelle“ is not stated** (D2). `p6-free` lets students vary the band width, the layering disturbance and the reading resolution; its text asks them to try what each does and states no conclusion. No question has the answer as an option; a test rejects „Fehlerquelle“ and „wichtigste Längenskala“ in every string. The diffusion length's glossary entry gives the formula and a day-long example, not the lab's 30–40 minutes. A p4 question on why the band is narrow was dropped for this reason.
6. **x² ∝ t is taught** (p2, p3), never as the answer to Auswertung 2's „Warum?“.

### Learning path

| # | Route | Chapter (nav) | Sub-pages | Embeds |
|---|---|---|---|---|
| 1 | `p1-setup` | Einstieg: Versuchsaufbau | Einführung · Komponenten · Messprogramm | — |
| 2 ★ | `p2-random-walk` | Diffusion im Teilchenmodell | Brownsche Bewegung · Der Nettostrom · Wie weit in welcher Zeit? | `p2-walk`, `p2-flow`, `p2-spread` |
| 3 ★ | `p3-fick` | Ficksche Gesetze | Fluss und Bilanz · Die Lösung · Das Profil im Zeitverlauf · Von der Steigung zu D | `p3-profile` |
| ⏱ | `p4-bridge` + `p5-measurement` | Die Messung | Licht und Konzentration · Die Messbrücke · Abgleichen · Zwei Küvetten, zwei Stoppuhren · Das Profil messen | `p4-bridge` |
| — | `target/tar-diffusion` | Abschluss | Offene Stellen · Lernpfad | — |
| opt. ★ | `p6-virtual-run` | Virtueller Versuch (optional, off the line) | Messung (1) und (2) · Messung (3) und (4) · Auswerten · Freie Simulation | `p6-run-1`, `p6-run-2`, `p6-free` |

★ effort rating: only after the numbered chapters (Carlo, 2026-12-11), p2 and p3, and after the optional p6 when it is taken (D4). Not rated: p1 (a guide, as in both other modules) and Die Messung (p4 + p5, unnumbered; p4 was rated before).

Differences from the plan's page list: p1's photo moved to page 2 (as precession's reference photo, beside the components), the labelled setup appears only once the labelling task is solved (it is its solution), p2's walk is two embeds (`p2-walk`, `p2-flow`: a gate belongs to one embed id), and p6's run is two embeds (`p6-run-1`, `p6-run-2`) sharing one run. The p1 page 1 has no video: whether the Lehrportal has one for Versuch 8 is open (L9).


## 3 The number question (D3 and D8)

`shared/evaluation/numeric/`: a retryable question with a text field (German decimal comma accepted), a unit and a relative tolerance; the reference comes from the page at run time. Tracked as text like the others: `selectedAnswers` holds the typed number, the summary shows it with its unit, and the expected answer is a sentence („D aus Ihren eigenen Messwerten, auf ±12 % genau“), never a number. Slip hints name typical factors (4, ¼, 60, 100). Portable to the other modules.

**Deviation from D3, for Carlo to confirm:** the plan recommends the script's D varied ±10 %. With any tolerance that a real analysis needs, the quoted script value would then pass without any analysis. The run's D is instead the script's value times a factor in [0.70, 0.85] or [1.15, 1.30], and the tolerance is ±12 %: the script's value never passes (a test checks 400 seeds), and a careful analysis of the run's own data lands within ±2 % (a test runs the protocol's analysis on 8 runs; 40 runs gave −1.4 % … +1.7 %). The page says that the simulation uses its own D, different from the script's.


## 4 Simulation

### 4.1 Model (`diffusion-model.ts`)

- Profile c/c₀ = ½(1 − erf(x/√(4D(t + t₀)))), x from the interface into the water; erf by Abramowitz–Stegun 7.1.26 with erf(0) = 0 exactly, so c₀/2 sits exactly at the interface.
- Layering disturbance δ as a time offset t₀ = δ²/(4D): same slope of x² against t, an intercept.
- Infinite medium: a test compares with the closed cuvette (method of images) and finds the walls change c by less than 10⁻³ within 100 min for the assumed fills.
- Light: T = 10^(−A₀ c/c₀); the band averages the **intensity** over its height (31 points), not the concentration.
- Bridge: R_PW = R_n (I/I_n)^(−γ), the needle ∝ (R − R_n)/(R + R_n), clipped. The null position doesn't depend on γ or R_n (tested); positive = darker than the filter.
- Random walk: 3000 dots, Gaussian steps of rms √(2DΔt) vertically, sideways only for the look; the reservoir reaches 16 mm above the interface so it doesn't run dry. Tests: ⟨Δx²⟩ = 2Dt, the histogram against erf within the statistical error, clearly more crossings down than up.
- Crossing counter (`p2-flow`): counted every 30 simulated seconds (`COUNT_INTERVAL`), not every step (2026-12-14). A random walk crosses the line the more often the finer its steps, so the count per frame depended on the monitor's refresh rate, and its large totals hid the excess (after 10 min 959 down, 906 up with 0.5 s steps; now about 145 and 92). The excess, the net flow (dots per mm)·√(Dt/π), is the same either way. p2's text states the 30 seconds.

### 4.2 The measurement (`run-engine.ts`, `VirtualRunService`)

- Two cuvettes, each with its own scale zero (`h0`, random per run, unknown to the student): the c₀/2 null marks it, which is a lesson of p4 and of the Auswerten page. Stopwatch 1 starts with the run, stopwatch 2 when cuvette 2 is first put in the beam (it is layered then).
- A filter change costs lab time (`filterChangeSeconds`), also while paused; the profile series therefore spans minutes in the table.
- Readings belong to measurement (1)/(2) on p6 page 1 and (3)/(4) on page 2, by the cuvette in the beam.
- The run lives in `localStorage` per student (key `diffusion:virtual-run_<id>`); lab time advances only while a run embed is open and not paused. „Virtuellen Versuch neu beginnen“ (page 1's table) starts a new run with a new D.
- **Not sent to the server** (D6 as recommended): only the existing channels are tracked (visits, attempts including the number question, ratings, marks, glossary views). Storing readings would need a portal table, `save.php` and the consent text.
- The HTML report carries the run's table (`runTable` block on p6 page 3; the readings come through `SummaryData.runReadings`).

### 4.3 Embeds and panel rules

Precession's rules (its section 5): one target per embed, helpers off unless needed (every preset sets every flag; tested), parameters as sliders (also the five filters and p3's three levels), switches only for helpers, Pause always, Zurücksetzen where there is something to reset, the sub-page's "Weiter" greyed out until the gate holds, never hidden, released in dev mode and when the canvas can't be drawn. Exceptions, written down as the plan asks:

- **The run embeds have five controls** (Zeitraffer, filter, height, Notieren, Küvette wechseln): they are the lab's own procedure, and leaving one out would change the procedure. No helpers and no profile there (the lab shows neither). No Zurücksetzen: the run is the student's data; starting over is the table's „neu beginnen“, with a confirmation.
- **Precession's loading states don't apply**: there is no download. A canvas without a 2D context releases the gate and says so.
- **The height has two step buttons** (one reading step) beside its slider: a 35 mm slider in 0.05 mm steps is too coarse to null by dragging, especially on a phone.
- **A filter change acts on release** (it costs lab time); the other sliders act while dragging.

| Embed (page) | Target | Views | Controls | Gate |
|---|---|---|---|---|
| `p2-walk` (p2 1/3) | random motion, no force | dots | Zeitraffer 10–600×; switch Teilchen verfolgen | 10 min simulated |
| `p2-flow` (p2 2/3) | net flow without a force | dots with the crossing counter | Zeitraffer; switch Teilchen verfolgen (the counter is always on, no switch: Carlo, 2026-12-14) | 10 min simulated |
| `p2-spread` (p2 3/3) | spread ∝ √t | dots, ⟨Δx²⟩ against t | Zeitraffer | 30 min simulated |
| `p3-profile` (p3 3/4) | each level moves ∝ √t, c₀/2 fixed | profile (x horizontal), x² of the level against t | Zeit 0–100 min (runs at 60×), Niveau c₀/2, c₀/4, c₀/8 | past 60 min, two levels with ≥ 5 points |
| `p4-bridge` (Die Messung 3/5) | the null method | cuvette, (profile), meter; profile frozen at 20 min | Graufilter, Höhe; switch Profil zeigen | needle in the zero zone for two filters |
| `p6-run-1` (p6 1/4) | measurements (1) and (2) | cuvette, meter | Zeitraffer 1–60×, Graufilter, Höhe; Notieren, Küvette wechseln | ≥ 8 readings in (1) and in (2) |
| `p6-run-2` (p6 2/4) | measurements (3) and (4) | cuvette, meter | as above | each filter ≥ 2 times in (3) and in (4) |
| `p6-free` (p6 4/4) | free experimenting | cuvette, (profile), meter | all lab controls, band width, layering disturbance, reading resolution; switches Profil, Filterniveaus, Grenzfläche | none |

`/dev/sims` shows every embed on one page in dev mode. Its run embeds use the student's run.


## 5 Figures

Generated by `tools/make_figures.py` (white plates): the setup after Bild 8.3, labelled and numbered (labelling figure in graphite), the timeline of the four measurements (approximate times, L6), Bild 8.2a on the lab's scale (√(4Dt) = 0, 1, 2 mm instead of the script's 0, 5, 15 mm) and Bild 8.2b with only the c₀/4 example marked, the thin-layer balance, the bridge circuit. The photo is the portal's `assets/m/versuch-8.jpg` (labelled).


## 6 How the plan's open points were settled for now

### Decisions (Carlo to confirm; all as the plan recommends unless noted)

| | Settled as |
|---|---|
| D1 spoiler line | as recommended (section 2.2) |
| D2 error source | explorable in `p6-free`, never stated |
| D3 the run's D | **changed**: away from the script's value, not around it (section 3) |
| D4 rating p6 | rated as one unit, when the optional chapter is taken |
| D5 which of 7/8 | not asked in the module (the survey t1 should) |
| D6 readings on the server | not stored |
| D7 orientation | as recommended |
| D8 number question | built, shared component |
| D9 names | `interapt-diffusion-module`, `/diffusion/`, `diffusion`, „Diffusion“, port 4202 |
| D10 no strands, no tests | as recommended |

### Lab facts: placeholders in `lab-values.ts` (every one marked ASSUMED there)

| | Assumed | Used for |
|---|---|---|
| L1 band height at the cuvette | 0.3 mm | the band average; `p6-free` 0.05–2 mm |
| L2 cuvette and fills | 40 mm high, 10 mm wide, 30 mm water, 10 mm dye | drawing, the walls test |
| L3 height scale | 0.05 mm steps; larger reading = band deeper in the water; zero arbitrary | the height control, the scale |
| L4 how the null is set up | „the bridge is nulled with the filter“, no detail | p4's text, the engine nulls on the filter's transmission |
| L5 filter change and re-null | 45 s | the run's clock |
| L6 timeline | cuvette 2 at ≈ 35 min, (3) at ≈ 40 min on stopwatch 2, (4) at ≈ 100 min | timeline figure, p6 texts |
| L7 „auf- bzw. absteigend“ | c₀/2 → c₀/32 and back | p5's text (says the tutors confirm it), p6-run-2's gate |
| L8 bridge and dye | A₀ = 2, γ = 0.8, lamp noise 0.2 % | the needle |
| L9 video, common mistakes | none; no video on p1 | — |

Also assumed: the layering disturbance δ = 0.1 mm in the run. The texts quote none of these numbers except 45 s and 0.05 mm (p6's controls): change those with `lab-values.ts`.


## 7 Shared files that differ from the precession copy

The frame is the same as in Pohl and precession (Pohl's `design_notes.md`, section 8, lists what is kept in sync). Changed here, each small:

- `core/services/mark-anchor.ts`: `MARK_EXCLUDE` names this module's components (`app-question`, `app-numeric`, `app-diffusion-sim`, `app-points-plot`, `app-run-table`) instead of `app-sim-embed`/`app-sim-panel`.
- `core/services/mark-context.ts`, `shared/mark-context/mark-context-dialog.component.ts`, `core/services/html-report.service.ts`: the report block `runTable` (unmarkable; the report renders the readings).
- `shared/evaluation/question.types.ts`: `NumericQuestion` in `AnyQuestion`.
- `shared/nav-bar/nav-bar.ts`, `.html`, `.css`: `segmentFromUrl()` finds the segment from `SEGMENTS` and `OPTIONAL_SEGMENTS` by any of its routes instead of a list of routes; the „Optional“ group (Pohl's `nav-group-title`, `nav-row--plain`, `isOptionalVisible()`).
- `core/services/summary.service.ts`: `SummaryData.runReadings`; module-specific labels as everywhere.
- Specs copied from precession were pointed at this module's routes and pages (`nav-bar`, `html-report`, `data-export`, `marks`, `visited-pages`, `side-dock`, `image-choice`).

Removed: `shared/sim-embed/`, `shared/sim-panel/`, `sim.version`, `tools/fetch-sim.sh`, `fragen_revision.md`, precession's pages, terms and figures.


## 8 Pitfalls

- **Zoneless change detection**: the app has no zone (Angular 21's default). The clock runs in `requestAnimationFrame`; anything the template reads must be a signal set at a known moment. Reading the engine directly in the template (the stopwatches) gave `NG0100 ExpressionChangedAfterItHasBeenChecked`; the panel now reads `readoutList`, a snapshot taken four times a second and after every action.
- **`ng test` compiles the whole project**, also for `--include`: a dangling import anywhere stops every spec. Plain TypeScript specs (the model, the engine) also run alone with `npx vitest run --globals --root . <file>`.
- **The panel's `.eval-btn` is `width: 100%`**: buttons inside a slider row need their own width (the height's step buttons once made the page 1544 px wide).
- **No glossary links inside glossary entries** (Carlo, 2026-12-14): only the learning pages handle clicks on `data-glossary`; in an entry the link is dead. Other terms stay plain text there. Checked by `glossary-terms.spec.ts`.
- **Local API:** the portal's `php -S` needs `PHP_CLI_SERVER_WORKERS=4`; without the portal the module runs as a guest and `api/auth/me` answers 500 through the proxy.


## 9 Open items

- **Phase 0:** Carlo's decisions D1–D10 (section 6; D3 deviates) and the lab facts L1–L9, from a lab visit, the tutors and one anonymised protocol for realistic data and noise. Then the values in `lab-values.ts`, the timeline figure and the screenshots again.
- **Review of texts and questions** (Carlo, tutors): all are first drafts (2026-12-10). In particular p4's statement that the null doesn't move with the supply voltage, p5's handling advice, and whether the p2 prediction (1 mm in 10 min) should use the lab's numbers at all.
- **A test by someone who hasn't done the experiment**: a full virtual run analysed with a spreadsheet (the plan's phase 4 criterion). The analysis itself is tested in code; the instructions on p6 are not.
- **Tracking against the database**: not tested (MySQL wasn't running). The local `api/config.php` lists `diffusion`; the server's doesn't (add it for phase 6, with test accounts under their own course key).
- **Hidden deploy (phase 6):** a GitHub repository and its secrets; the workflow is ready.
- **Not yet looked at:** the effort pop-up and the marks overlay in this module, real touch devices (the height's step buttons, the sliders), screen readers on the canvases (each has a fixed `aria-label`; the needle's direction isn't announced).
- **Inherited:** the header and nav CSS exceed the 5 kB component budget (warnings, as in precession).
