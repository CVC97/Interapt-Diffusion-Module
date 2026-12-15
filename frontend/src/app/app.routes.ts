import { Routes } from '@angular/router';

import { Home } from './features/home/home';
import { GLOSSARY_TERMS } from './features/glossary/glossary-terms';

// learning features
import { P1Setup } from './features/learning_features/p1-setup/p1-setup';
import { P2RandomWalk } from './features/learning_features/p2-random-walk/p2-random-walk';
import { P3Fick } from './features/learning_features/p3-fick/p3-fick';
import { P4Bridge } from './features/learning_features/p4-bridge/p4-bridge';
import { P5Measurement } from './features/learning_features/p5-measurement/p5-measurement';
import { P6VirtualRun } from './features/learning_features/p6-virtual-run/p6-virtual-run';

// target features
import { TarDiffusion } from './features/target_features/tar-diffusion/tar-diffusion';

// dev: every simulation embed on one page (dev mode only)
import { DevSims } from './features/dev/dev-sims';



export const routes: Routes = [
    { path: '', component: Home, title: 'Diffusion' },

    // glossary terms, for direct links; students open them in the overlay (shared/glossary-overlay)
    ...GLOSSARY_TERMS.map(t => ({ path: 'glossary/' + t.slug, component: t.component, title: t.title })),

    // learning pages
    { path: 'learning/p1-setup',           component: P1Setup,             title: 'Einstieg: Versuchsaufbau' },
    { path: 'learning/p2-random-walk',     component: P2RandomWalk,        title: 'Diffusion im Teilchenmodell' },
    { path: 'learning/p3-fick',            component: P3Fick,              title: 'Ficksche Gesetze' },
    { path: 'learning/p4-bridge',          component: P4Bridge,            title: 'Die Messung' },
    { path: 'learning/p5-measurement',     component: P5Measurement,       title: 'Die Messung' },
    { path: 'learning/p6-virtual-run',     component: P6VirtualRun,        title: 'Virtueller Versuch' },

    // target pages
    { path: 'target/tar-diffusion', component: TarDiffusion, title: 'Abschluss: Diffusion' },

    { path: 'dev/sims', component: DevSims, title: 'Simulationen (Entwicklung)' },
];
