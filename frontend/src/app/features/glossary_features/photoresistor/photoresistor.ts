import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-photoresistor',
    standalone: true,
    templateUrl: './photoresistor.html',
    styleUrl: './photoresistor.css',
})
export class Photoresistor extends GlossaryBase {
    photoresistorText!: SafeHtml;
    photoresistorFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.photoresistorText = this.sanitizer.bypassSecurityTrustHtml(`
Ein Photowiderstand (LDR, <i>light dependent resistor</i>) ist ein Halbleiterbauteil, dessen Widerstand mit
zunehmender Beleuchtung abnimmt.
        `);

        this.photoresistorFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Licht hebt im Halbleiter (oft Cadmiumsulfid) Elektronen in einen leitenden Zustand; je mehr Licht, desto mehr
bewegliche Ladungsträger und desto kleiner der Widerstand. Der Zusammenhang ist nicht linear, ungefähr
$R \\propto I^{-\\gamma}$ mit $\\gamma$ etwas unter 1, und er hängt vom Exemplar und von der Temperatur ab. Außerdem reagiert
ein Photowiderstand mit einer Verzögerung von Millisekunden bis Sekunden.<br><br>
Für eine genaue Messung der Lichtstärke ist er deshalb ungeeignet, für einen Vergleich aber gut: In der
<a data-glossary="null-method" class="glossary-link">Nullmethode</a> zählt nur, ob zweimal dasselbe Licht auf ihn fällt.
        `);
    }
}
