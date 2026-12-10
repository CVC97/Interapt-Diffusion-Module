import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-diffusion',
    standalone: true,
    templateUrl: './diffusion.html',
    styleUrl: './diffusion.css',
})
export class Diffusion extends GlossaryBase {
    diffusionText!: SafeHtml;
    diffusionFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.diffusionText = this.sanitizer.bypassSecurityTrustHtml(`
Der Transport eines Stoffs durch die zufällige Bewegung seiner Teilchen, ohne jede Kraft und ohne Strömung.
        `);

        this.diffusionFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Jedes Teilchen führt eine <a data-glossary="random-walk" class="glossary-link">Zufallsbewegung</a> aus und bevorzugt
keine Richtung. Ist der Stoff ungleich verteilt, überqueren trotzdem mehr Teilchen eine Fläche von der dichteren Seite
her als von der dünneren: Es entsteht ein Nettostrom von hoher zu niedriger Konzentration. Er hört erst auf, wenn die
Konzentration überall gleich ist; die Teilchen bewegen sich dann weiter, nur gleich oft in jede Richtung.<br><br>
Diffusion ist über kurze Strecken schnell und über lange langsam, denn die
<a data-glossary="diffusion-length" class="glossary-link">Diffusionslänge</a> wächst nur mit der Wurzel der Zeit. Beschrieben
wird sie durch die <a data-glossary="ficks-laws" class="glossary-link">Fickschen Gesetze</a>.
        `);
    }
}
