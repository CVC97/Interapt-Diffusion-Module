import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-diffusion-length',
    standalone: true,
    templateUrl: './diffusion-length.html',
    styleUrl: './diffusion-length.css',
})
export class DiffusionLength extends GlossaryBase {
    diffusionLengthText!: SafeHtml;
    diffusionLengthFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.diffusionLengthText = this.sanitizer.bypassSecurityTrustHtml(`
Die typische Strecke, über die sich ein Stoff in der Zeit $t$ durch Diffusion ausbreitet.
        `);

        this.diffusionLengthFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Für eine Zufallsbewegung in einer Richtung ist die Streuung der Teilchen $\\sqrt{\\langle \\Delta x^2 \\rangle} = \\sqrt{2Dt}$.
Im Profil zweier überschichteter Flüssigkeiten steht dagegen $\\sqrt{4Dt}$ im Argument der
<a data-glossary="error-function" class="glossary-link">Fehlerfunktion</a>. Beide Ausdrücke unterscheiden sich nur um den
Faktor $\\sqrt{2}$; welcher gemeint ist, sollte man dazusagen.<br><br>
Entscheidend ist die Wurzel: Die doppelte Strecke braucht die vierfache Zeit. Zucker breitet sich in ruhigem Wasser
durch Diffusion allein in einem Tag nur rund einen Zentimeter weit aus; deshalb rührt man um.
        `);
    }
}
