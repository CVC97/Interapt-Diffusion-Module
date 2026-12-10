import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-absorption',
    standalone: true,
    templateUrl: './absorption.html',
    styleUrl: './absorption.css',
})
export class Absorption extends GlossaryBase {
    absorptionText!: SafeHtml;
    absorptionFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.absorptionText = this.sanitizer.bypassSecurityTrustHtml(`
Eine gefärbte Lösung schwächt Licht, das sie durchquert: Die Farbstoffmoleküle absorbieren einen Teil davon.
Jede dünne Lage der Lösung schluckt denselben <em>Bruchteil</em> des Lichts, das sie erreicht.
        `);

        this.absorptionFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Daraus folgt das Lambert-Beersche Gesetz für die durchgelassene Lichtstärke
$$I = I_0 \\cdot 10^{-\\varepsilon\\, c\\, d},$$
mit der Konzentration $c$, der Schichtdicke $d$ und einem Stoffwert $\\varepsilon$. Der Exponent $A = \\varepsilon c d$ heißt
Extinktion oder Absorbanz.<br><br>
Im Versuch kommt es auf die Form des Gesetzes nicht an: Wichtig ist nur, dass zu jeder Konzentration genau eine
Lichtstärke gehört. Ein <a data-glossary="grey-filter" class="glossary-link">Graufilter</a> mit derselben Schwächung
steht dann für diese Konzentration.
        `);
    }
}
