import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-brownian-motion',
    standalone: true,
    templateUrl: './brownian-motion.html',
    styleUrl: './brownian-motion.css',
})
export class BrownianMotion extends GlossaryBase {
    brownianMotionText!: SafeHtml;
    brownianMotionFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.brownianMotionText = this.sanitizer.bypassSecurityTrustHtml(`
Die regellose Zitterbewegung kleiner Teilchen in einer Flüssigkeit oder einem Gas. Der Botaniker Robert Brown
beobachtete sie 1827 unter dem Mikroskop an winzigen Teilchen in Wasser.
        `);

        this.brownianMotionFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Albert Einstein erklärte sie 1905: Die Teilchen werden von allen Seiten von den Molekülen der Flüssigkeit gestoßen,
die sich wegen ihrer Temperatur ständig bewegen. Die Stöße heben sich im Mittel auf, schwanken aber zufällig, und so
führt das Teilchen eine <a data-glossary="random-walk" class="glossary-link">Zufallsbewegung</a> aus.<br><br>
Für die Moleküle eines gelösten Stoffs gilt dasselbe. Ihre Brownsche Bewegung ist die einzige Ursache der
<a data-glossary="diffusion" class="glossary-link">Diffusion</a>: Es gibt keine Kraft, die sie in eine Richtung treibt.
        `);
    }
}
