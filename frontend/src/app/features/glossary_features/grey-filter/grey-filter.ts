import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-grey-filter',
    standalone: true,
    templateUrl: './grey-filter.html',
    styleUrl: './grey-filter.css',
})
export class GreyFilter extends GlossaryBase {
    greyFilterText!: SafeHtml;
    greyFilterFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.greyFilterText = this.sanitizer.bypassSecurityTrustHtml(`
Ein Graufilter (Neutraldichtefilter) schwächt Licht aller Farben um denselben Faktor, ohne es zu färben.
        `);

        this.greyFilterFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Im Versuch gibt es fünf Graufilter, beschriftet mit $c/c_0 = 1/2,\\ 1/4,\\ 1/8,\\ 1/16,\\ 1/32$. Jeder lässt so viel Licht
durch wie die Küvette an einer Stelle, an der der Farbstoff diese Konzentration hat. Mit dem Filter im Strahl wird die
<a data-glossary="wheatstone-bridge" class="glossary-link">Messbrücke</a> abgeglichen; zeigt sie später ohne Filter
wieder null, fällt der Lichtstreifen durch genau diese Konzentration.<br><br>
Die Beschriftung nennt eine Konzentration, keinen Bruchteil des Lichts: Der Filter $c_0/8$ lässt nicht ein Achtel des
Lichts durch.
        `);
    }
}
