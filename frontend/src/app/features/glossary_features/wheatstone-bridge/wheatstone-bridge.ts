import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-wheatstone-bridge',
    standalone: true,
    templateUrl: './wheatstone-bridge.html',
    styleUrl: './wheatstone-bridge.css',
})
export class WheatstoneBridge extends GlossaryBase {
    wheatstoneBridgeText!: SafeHtml;
    wheatstoneBridgeFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.wheatstoneBridgeText = this.sanitizer.bypassSecurityTrustHtml(`
Eine Schaltung aus zwei Spannungsteilern an derselben Spannung, deren Mittelpunkte über einen Strommesser verbunden
sind.
        `);

        this.wheatstoneBridgeFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Teilen beide Spannungsteiler die Spannung im selben Verhältnis, liegen ihre Mittelpunkte auf demselben Potential,
und durch den Strommesser fließt kein Strom. Mit den Widerständen $R_1, R_2$ des einen und $R_3, R_4$ des anderen Teilers
lautet diese Abgleichbedingung
$$\\frac{R_1}{R_2} = \\frac{R_3}{R_4}.$$
Die Spannung selbst kommt darin nicht vor. Im Versuch besteht die Brücke aus dem
<a data-glossary="photoresistor" class="glossary-link">Photowiderstand</a> PW, einem festen Widerstand $R$ und einem
Potenziometer PO, dessen zwei Teile das zweite Paar bilden. Sie wird als
<a data-glossary="null-method" class="glossary-link">Nullmethode</a> benutzt.
        `);
    }
}
