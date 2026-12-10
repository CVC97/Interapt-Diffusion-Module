import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-ficks-laws',
    standalone: true,
    templateUrl: './ficks-laws.html',
    styleUrl: './ficks-laws.css',
})
export class FicksLaws extends GlossaryBase {
    ficksLawsText!: SafeHtml;
    ficksLawsFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.ficksLawsText = this.sanitizer.bypassSecurityTrustHtml(`
Die beiden Grundgleichungen der Diffusion, aufgestellt 1855 von Adolf Fick.
        `);

        this.ficksLawsFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
<strong>1. Ficksches Gesetz:</strong> Der Diffusionsstrom zeigt von hoher zu niedriger Konzentration und ist
proportional zum Gefälle,
$$j = -D\\,\\frac{\\partial c}{\\partial x} \\qquad\\text{bzw.}\\qquad \\vec{j} = -D\\,\\nabla c.$$
<strong>2. Ficksches Gesetz:</strong> Zusammen mit der
<a data-glossary="continuity-equation" class="glossary-link">Kontinuitätsgleichung</a> folgt, wie sich die Konzentration
mit der Zeit ändert:
$$\\frac{\\partial c}{\\partial t} = D\\,\\frac{\\partial^2 c}{\\partial x^2} \\qquad\\text{bzw.}\\qquad \\frac{\\partial c}{\\partial t} = D\\,\\Delta c.$$
Die zweite Form gilt, wenn $D$ nicht von der Konzentration abhängt. Dieselbe Gleichung beschreibt die Wärmeleitung, mit
der Temperatur statt der Konzentration.
        `);
    }
}
