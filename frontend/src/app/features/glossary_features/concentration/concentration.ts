import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-concentration',
    standalone: true,
    templateUrl: './concentration.html',
    styleUrl: './concentration.css',
})
export class Concentration extends GlossaryBase {
    concentrationText!: SafeHtml;
    concentrationFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.concentrationText = this.sanitizer.bypassSecurityTrustHtml(`
Die Menge eines gelösten Stoffs pro Volumen der Lösung, zum Beispiel in $\\mathrm{mol/m^3}$.
        `);

        this.concentrationFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Im Versuch ist $c_0$ die Konzentration der Methylenblaulösung, die über das Wasser geschichtet wird. Alle
Konzentrationen werden relativ dazu angegeben: $c/c_0 = 1$ im reinen Farbstoff, $c/c_0 = 0$ im reinen Wasser. Die
<a data-glossary="grey-filter" class="glossary-link">Graufilter</a> sind mit solchen Verhältnissen beschriftet, von
$c_0/2$ bis $c_0/32$.<br><br>
Für die <a data-glossary="ficks-laws" class="glossary-link">Fickschen Gesetze</a> spielt die Einheit keine Rolle: Sie sind
linear in $c$, das Verhältnis $c/c_0$ gehorcht denselben Gleichungen.
        `);
    }
}
