import { Component } from '@angular/core';
import { DevModeService } from '../../core/services/dev-mode';
import { DiffusionSim } from '../../shared/diffusion-sim/diffusion-sim';
import { SIM_PRESETS } from '../../shared/diffusion-sim/sim-presets';

// Every simulation embed on one page, with its target and page, for reviewing them side by side (dev mode only).
// The run embeds share the student's run with p6: readings made here are real readings.
@Component({
    selector: 'app-dev-sims',
    imports: [DiffusionSim],
    template: `
        <div class="container">
            <div class="card">
                <h1>Simulationen</h1>
                @if (devMode.isEnabled) {
                    @for (p of presets; track p.id) {
                        <h2>{{ p.id }}</h2>
                        <p><code>{{ p.page }}</code>: {{ p.learningTarget }}</p>
                        <app-diffusion-sim [presetId]="p.id" />
                    }
                } @else {
                    <p>Diese Seite gibt es nur im Entwicklermodus.</p>
                }
            </div>
        </div>`,
})
export class DevSims {
    readonly presets = Object.values(SIM_PRESETS);
    constructor(public devMode: DevModeService) {}
}
