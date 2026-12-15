# Lernmodul zur Diffusion

Lernmodul zum Experiment "Diffusion" (Versuch 8) des Grundpraktikums zur Experimentalphysik I der Georg-August-Universität Göttingen.

It prepares students for the lab session in one linear path: the setup, diffusion as random molecular motion, Fick's laws and the erf profile, the measuring principle (photoresistor, Wheatstone bridge, grey filters as a null method) and the measurement strategy. It ends with a **virtual run of the whole measurement**: the students take their own simulated readings with two cuvettes and two stopwatches, analyse them as in the protocol and determine D. A personal summary of the learning path closes it.

**Not released** (2026-12-10): no card on the portal's landing pages; reachable at `/diffusion/` and through `login/?next=diffusion` only (the portal's `roadmaps.md`, section 7).

This README says how to run, deploy and extend the module. **Why** it is built the way it is (concept, simulation, spoiler rules, open items) is in [design_notes.md](design_notes.md). The plan it was built from is `../interapt-portal/roadmaps/08-diffusion.md`.

The frame (tracking, summary and HTML report, glossary, marks, designs, the linear nav) is copied from the [precession module](../interapt-precession-module/), which copied it from the Pohl module. The login, the API and the database are the portal's (`../interapt-portal/`).


## Project Structure Tree

<details>
<summary>Project Structure Tree</summary>

```
.htaccess                                       // routing: Angular URLs → index.html (RewriteBase / locally)
.gitignore
README.md
design_notes.md                                 // decisions and their reasons, open items
│
├── .github/workflows/deploy.yml                // CI/CD: build + SFTP deploy to /diffusion/ on push to master
│
├── tools/
│       make_figures.py                         // generates the drawn SVG figures in assets/images
│
└── frontend/                                   // Angular application (port 4202)
    │   angular.json                            // build configuration; ng serve on 4202
    │   proxy.conf.json                         // dev proxy: /api → the portal on localhost:8000
    │
    └── src/
        │   index.html                          // app shell + MathJax configuration
        │   styles*.css                         // global styles, designs (M, Classic, Barbie), evaluation, simulation, summary
        │   testing/canvas-stub.ts              // a 2D context for specs (jsdom has none)
        │
        ├── assets/                             // icons, the photo, generated figures per page
        │
        └── app/
            │   app.routes.ts                   // all routes, including the dev page /dev/sims
            │
            ├── core/services/                  // tracking, session, summary, report, marks, glossary views,
            │                                   // virtual-run.ts (the student's virtual run)
            ├── shared/
            │   ├── diffusion-sim/              // the simulation: model, engine, presets, drawing, component
            │   ├── run-table/                  // the virtual run's readings, CSV download
            │   ├── points-plot/                // points-only plots (SVG): no fit, no slope
            │   ├── evaluation/                 // question types; numeric/ is new (number question)
            │   │                               // question-block/: one component that picks the type
            │   └── header/ footer/ nav-bar/ side-dock/ glossary-overlay/ mark-*/ marks-overlay/ unclear-review/
            │
            └── features/
                ├── home/                       // start page
                ├── glossary/ glossary_features/// 14 terms, one component each, registry glossary-terms.ts
                ├── learning_features/          // p1–p6; learning-page.ts: what every page does
                ├── target_features/            // tar-diffusion: Offene Stellen and the Lernpfad
                └── dev/                        // /dev/sims: every embed on one page (dev mode only)
```
</details>


## Running Locally

You need Node.js 22 or newer and, for saving progress, the portal `../interapt-portal/` (login, PHP API, Docker MySQL) set up as its README says. There is no simulation to download: the simulation is part of the module.

```bash
cd frontend
npm install
npx ng serve            # port 4202 (angular.json), where the login page sends it
```

With the portal running (`sudo docker compose up -d` and `PHP_CLI_SERVER_WORKERS=4 php -S localhost:8000 api/router.php` in `../interapt-portal/`):

- **`http://localhost:8000/login/?next=diffusion`**: log in like a student (progress is saved; `diffusion` must be under `modules` in the portal's `api/config.php`)
- **`http://localhost:4202`**: the app directly; without a login as a guest (nothing is saved)
- **`http://localhost:4202/dev/sims`**: every simulation embed on one page (dev mode: `sessionStorage.devMode = 'true'`, or Shift+Alt+D and the phrase)

Tests: `npx ng test --watch=false` (all specs, including the physics model, the run engine and the question and spoiler checks).

Figures: `python3 tools/make_figures.py frontend/src/assets/images`.


## Deploying to the Server

Pushing to `master` runs `.github/workflows/deploy.yml`: `npm ci`, the build timestamp, `ng build --base-href "https://interapt.uni-goettingen.de/diffusion/"`, a production `.htaccess` (`RewriteBase /diffusion/`), and an SFTP mirror of the build to `SFTP_REMOTE_DIR` (`--delete`). The secrets are the same five as in the other modules (`SFTP_HOST`, `SFTP_PORT`, `SFTP_USER`, `SFTP_PASS`, `SFTP_REMOTE_DIR`, the last pointing at the `diffusion/` directory).

**Before the first deploy** (the plan's phase 6, hidden deploy): the repository has no remote yet. Deploying puts the module at `/diffusion/` but shows it nowhere: the landing pages get no card until Carlo releases it. Tracking on the server needs `'diffusion'` under `modules` in the server's `api/config.php`; keep test accounts apart (their own course key).


## API

The module calls the portal's API at the server root, relative to its `<base href>` (`../api/…`), with `MODULE_NAME = 'diffusion'` (`storage-prefix.ts`):

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/auth/me` | Who is logged in (on startup); 401 = guest |
| GET | `/api/progress?module=diffusion` | Page visits, latest attempts, ratings, marks of this module |
| POST | `/api/progress/save` | `{module, visits, attempts, ratings, marks, glossary}` |

The virtual run's readings are **not** sent: they stay in `localStorage` (design_notes.md, section 4).


## Project Services (module-specific ones)

- **storage-prefix.ts:** `'diffusion:'` and `MODULE_NAME = 'diffusion'`; unique, because all modules share one origin and one `localStorage`
- **virtual-run.ts:** the student's virtual run, per student in `localStorage`; the number question's reference D
- **effort-units.ts:** p2, p3 and the optional p6 are rated (only the numbered chapters, and p6 when taken)
- **summary.service.ts:** labels and page totals; puts the run's readings into the report
- **learning-report-registry.ts:** every sub-page's blocks for the report, including `runTable`

Everything else is the shared frame, as in the precession module's README.


## Adding a Learning Page

A page is a component extending `LearningPage` (`features/learning_features/learning-page.ts`) with its `<page>-content.ts` and `<page>-questions.ts`; it uses the shared `learning-page.css`. Each question is one line in the template: `<app-question [questionId]="q.questionN.questionId" [def]="q.questionN" (answered)="onAnswered('questionN', $event)" />`. Then:

1. Route in `app.routes.ts`
2. Segment and sub-pages in `SEGMENTS` (`shared/nav-bar/segments.ts`), or in `OPTIONAL_SEGMENTS` for a page off the line; `segmentFromUrl()` finds it by any of its routes (a chapter may span two: then `PAGE_OFFSETS` in `summary.service.ts`)
3. Tracking ID in `MODULE_LABELS`, route in `PAGE_LABELS` and `PAGE_TOTALS` (`summary.service.ts`)
4. One `PAGE_REGISTRY` entry per sub-page, blocks in the template's order (`learning-report-registry.ts`)
5. An entry in `PAGES` of `learning-question-feedback.spec.ts`, and the content module in `CONTENT` there (the spoiler checks read it)
6. A simulation: its preset in `shared/diffusion-sim/sim-presets.ts`, `<app-diffusion-sim presetId="…" />` in the template, the page's "Weiter" bound to `gate('…')`

Conventions: routes `learning/p<n>-<name>`, tracking IDs `p<n>-<name>-module`, question IDs `p<n>-<name>-<k>-<description>`; IDs are stored in the database, so choose them once. German, formal "Sie". Never spoil the Auswertung (design_notes.md, section 2).


## Features

### Learning Path

| # | Route | Chapter | Sub-pages | Simulation | Questions |
|---|---|---|---|---|---|
| 1 | `p1-setup` | Einstieg: Versuchsaufbau | Einführung · Komponenten · Messprogramm | — | 5 |
| 2 ★ | `p2-random-walk` | Diffusion im Teilchenmodell | Brownsche Bewegung · Der Nettostrom · Wie weit in welcher Zeit? | `p2-walk`, `p2-flow`, `p2-spread` | 6 |
| 3 ★ | `p3-fick` | Ficksche Gesetze | Fluss und Bilanz · Die Lösung · Das Profil im Zeitverlauf · Von der Steigung zu D | `p3-profile` | 9 |
| ⏱ | `p4-bridge` + `p5-measurement` | Die Messung | Licht und Konzentration · Die Messbrücke · Abgleichen · Zwei Küvetten, zwei Stoppuhren · Das Profil messen | `p4-bridge` | 10 |
| — | `target/tar-diffusion` | Abschluss | Offene Stellen · Lernpfad | — | — |
| opt. ★ | `p6-virtual-run` | Virtueller Versuch (optional, off the line) | Messung (1) und (2) · Messung (3) und (4) · Auswerten · Freie Simulation | `p6-run-1`, `p6-run-2`, `p6-free` | 2 |

★ effort rating after the chapter. 32 questions in all: single and multiple choice, one labelling task (`p1-setup-2-aufbau-beschriften`) and one number question (`p6-virtual-run-2-d`).

### Simulation

A canvas simulation in the page (no Unity, no iframe, nothing to download): `shared/diffusion-sim/`.

| File | What it is |
|---|---|
| `diffusion-model.ts` | the physics as pure functions: erf, the profile, the bounded cuvette, light and slit, the bridge, the random walk |
| `run-engine.ts` | the measurement: two cuvettes, two stopwatches, filters, height, readings, CSV |
| `lab-values.ts` | the lab's numbers; every one marked ASSUMED is a placeholder until the lab facts are collected |
| `sim-presets.ts` | one entry per embed: views, start values, controls, gate |
| `diffusion-draw.ts` | one drawing function per view |
| `diffusion-sim.ts` | the component: clock, drawing, panel |

### Glossary

absorption (Absorption, Lambert-Beer) · brownian-motion · concentration · continuity-equation · diffusion · diffusion-coefficient · diffusion-length · error-function · ficks-laws · grey-filter · null-method · photoresistor · random-walk · wheatstone-bridge

### Figures

The photo (`p1_setup/versuch.jpg`) is the portal's `assets/m/versuch-8.jpg`. Everything else is generated by `tools/make_figures.py`: the setup (Bild 8.3) labelled and numbered, the timeline of the four measurements, Bild 8.2a/b on the lab's scale, the thin-layer balance and the bridge.
