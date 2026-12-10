import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-diffusion-coefficient',
    standalone: true,
    templateUrl: './diffusion-coefficient.html',
    styleUrl: './diffusion-coefficient.css',
})
export class DiffusionCoefficient extends GlossaryBase {
    diffusionCoefficientText!: SafeHtml;
    diffusionCoefficientFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.diffusionCoefficientText = this.sanitizer.bypassSecurityTrustHtml(`
Der Diffusionskoeffizient $D$ gibt an, wie schnell sich ein Stoff durch Diffusion ausbreitet. Seine Einheit ist
$\\mathrm{m^2/s}$.
        `);

        this.diffusionCoefficientFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Er steht im <a data-glossary="ficks-laws" class="glossary-link">1. Fickschen Gesetz</a> als Faktor zwischen
Konzentrationsgefälle und Strom, $j = -D\\,\\partial c/\\partial x$. Für die Bewegung eines einzelnen Teilchens bedeutet er:
Das mittlere Verschiebungsquadrat in einer Richtung wächst wie
$$\\langle \\Delta x^2 \\rangle = 2Dt.$$
$D$ hängt vom gelösten Stoff (größere Moleküle diffundieren langsamer), vom Lösungsmittel (zähere Flüssigkeiten bremsen)
und von der Temperatur ab. Für Methylenblau in Wasser gibt das Skript $D \\approx 4 \\cdot 10^{-10}\\,\\mathrm{m^2/s}$ an;
in Gasen ist $D$ etwa zehntausendmal größer.
        `);
    }
}
