import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-random-walk',
    standalone: true,
    templateUrl: './random-walk.html',
    styleUrl: './random-walk.css',
})
export class RandomWalk extends GlossaryBase {
    randomWalkText!: SafeHtml;
    randomWalkFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.randomWalkText = this.sanitizer.bypassSecurityTrustHtml(`
Eine Bewegung aus vielen Schritten in zufälliger Richtung, jeder unabhängig vom vorigen und ohne Vorzugsrichtung.
        `);

        this.randomWalkFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Im Mittel bleibt das Teilchen am Startort, aber seine Streuung wächst. Nach $N$ Schritten der Länge $\\ell$ ist das
mittlere Verschiebungsquadrat $N\\ell^2$, die typische Entfernung also $\\sqrt{N}\\,\\ell$: proportional zur Wurzel der Schrittzahl
und damit der Zeit. In einer Richtung gilt mit dem
<a data-glossary="diffusion-coefficient" class="glossary-link">Diffusionskoeffizienten</a>
$$\\langle \\Delta x^2 \\rangle = 2Dt.$$
Die <a data-glossary="brownian-motion" class="glossary-link">Brownsche Bewegung</a> der Moleküle ist eine solche
Zufallsbewegung, und viele davon zusammen ergeben die Diffusion.
        `);
    }
}
