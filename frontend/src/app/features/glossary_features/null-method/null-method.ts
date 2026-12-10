import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-null-method',
    standalone: true,
    templateUrl: './null-method.html',
    styleUrl: './null-method.css',
})
export class NullMethod extends GlossaryBase {
    nullMethodText!: SafeHtml;
    nullMethodFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.nullMethodText = this.sanitizer.bypassSecurityTrustHtml(`
Bei einer Nullmethode wird eine unbekannte Größe mit einer Vergleichsgröße so lange abgestimmt, bis ein
Anzeigegerät null zeigt.
        `);

        this.nullMethodFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Das Anzeigegerät muss dann nicht geeicht sein: Es muss nur zuverlässig erkennen, ob ein Unterschied besteht.
Bekannte Beispiele sind die Balkenwaage (Gleichgewicht mit Gewichtsstücken) und die
<a data-glossary="wheatstone-bridge" class="glossary-link">Wheatstonesche Messbrücke</a>.<br><br>
Im Versuch dient der <a data-glossary="grey-filter" class="glossary-link">Graufilter</a> als Vergleich: Die Brücke wird
mit ihm abgeglichen, danach wird die Küvette verschoben, bis wieder null angezeigt wird. Weder die Kennlinie des
<a data-glossary="photoresistor" class="glossary-link">Photowiderstands</a> noch die Eichung des Strommessers gehen
in das Ergebnis ein.
        `);
    }
}
