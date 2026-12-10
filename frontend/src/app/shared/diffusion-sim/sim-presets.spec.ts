import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { PROFILE_LEVELS, SIM_HELPERS, SIM_PRESETS, experimentControls } from './sim-presets';
import { FILTERS } from './lab-values';

const presets = Object.values(SIM_PRESETS);

describe('SIM_PRESETS', () => {
    it.each(presets)('$id sets every helper flag explicitly (defaults would show helpers)', p => {
        expect(Object.keys(p.show).sort()).toEqual([...SIM_HELPERS].sort());
    });

    it.each(presets)('$id has one id, a page, a target and a gate (except the free simulation)', p => {
        expect(SIM_PRESETS[p.id]).toBe(p);
        expect(p.page).toMatch(/^\/learning\/p\d-[a-z-]+\?page=\d$/);
        expect(p.learningTarget.length).toBeGreaterThan(20);
        if (p.free) {
            expect(p.gate).toBeUndefined();
        } else {
            expect(p.gate).toBeTypeOf('function');
            expect(p.gateHint).toMatch(/^Weiter geht es, sobald/);
        }
    });

    it.each(presets.filter(p => !p.free && p.mode !== 'run'))('$id offers at most three controls that change the experiment', p => {
        expect(experimentControls(p).length).toBeLessThanOrEqual(3);
    });

    it('lets the run embeds offer the lab\'s own controls, no helpers and no profile', () => {
        for (const p of presets.filter(p => p.mode === 'run')) {
            expect(p.controls.filter(c => c.kind === 'switch')).toEqual([]);
            expect(p.views).not.toContain('profile');
            expect(Object.values(p.show).every(v => !v)).toBe(true);
        }
    });

    it('switches only show or hide helpers', () => {
        for (const p of presets) {
            for (const c of p.controls) if (c.kind === 'switch') expect(SIM_HELPERS).toContain(c.show);
        }
    });

    it('never lets the profile marker go beyond c₀/8 (spoiler rule 2)', () => {
        expect(PROFILE_LEVELS).toEqual([1 / 2, 1 / 4, 1 / 8]);
        const p3 = SIM_PRESETS['p3-profile'];
        const level = p3.controls.find(c => c.kind === 'slider' && c.key === 'level');
        expect(level && level.kind === 'slider' && level.max).toBe(p3.levels!.length - 1);
        expect(p3.levels!.every(c => c >= 1 / 8)).toBe(true);
    });

    it('offers the five filters by their concentration', () => {
        const run = SIM_PRESETS['p6-run-1'];
        const filter = run.controls.find(c => c.kind === 'slider' && c.key === 'filter');
        expect(filter && filter.kind === 'slider' && filter.list?.length).toBe(FILTERS.length);
    });

    it('is embedded on the page each preset names, once', () => {
        const dir = join(process.cwd(), 'src/app/features/learning_features');
        const templates = readdirSync(dir, { withFileTypes: true }).filter(d => d.isDirectory())
            .map(d => ({ route: d.name, html: readFileSync(join(dir, d.name, `${d.name}.html`), 'utf8') }));
        for (const p of presets) {
            const route = p.page.split('?')[0].replace('/learning/', '');
            const html = templates.find(t => t.route === route)!.html;
            expect(html.split(`presetId="${p.id}"`).length - 1).toBe(1);
        }
    });

    it('shows no D, slope or fit anywhere in the simulation (spoiler rule 1)', () => {
        const dir = join(process.cwd(), 'src/app/shared/diffusion-sim');
        const ui = ['diffusion-sim.html', 'diffusion-draw.ts', 'diffusion-sim.ts'].map(f => readFileSync(join(dir, f), 'utf8')).join('\n');
        // labels drawn or shown: none names D, a slope or a fit
        const shown = [...ui.matchAll(/label\(ctx, [`'](.*?)[`']/g), ...ui.matchAll(/(?:xLabel|yLabel): '(.*?)'/g)].map(m => m[1]);
        for (const s of shown) expect(s).not.toMatch(/\bD\b|Steigung|Fit|Ausgleich/);
    });
});
