import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-error-function',
    standalone: true,
    templateUrl: './error-function.html',
    styleUrl: './error-function.css',
})
export class ErrorFunction extends GlossaryBase {
    errorFunctionText!: SafeHtml;
    errorFunctionFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.errorFunctionText = this.sanitizer.bypassSecurityTrustHtml(`
Die Gaußsche Fehlerfunktion ist die Fläche unter der Gauß-Funktion $e^{-v^2}$ von $0$ bis $y$, so normiert, dass sie
für große $y$ gegen $1$ strebt:
        `);

        this.errorFunctionFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
$$\\mathrm{erf}(y) = \\frac{2}{\\sqrt{\\pi}}\\int_0^y e^{-v^2}\\,\\mathrm{d}v.$$
Gauß-Funktion und Fehlerfunktion sind also nicht dasselbe: Die Gauß-Funktion steht unter dem Integral, die
Fehlerfunktion ist das Integral. Sie ist ungerade, $\\mathrm{erf}(-y) = -\\mathrm{erf}(y)$, mit $\\mathrm{erf}(0) = 0$. Einige Werte:
$\\mathrm{erf}(0{,}5) \\approx 0{,}52$, $\\mathrm{erf}(1) \\approx 0{,}84$, $\\mathrm{erf}(2) \\approx 0{,}995$.<br><br>
Ihren Namen hat sie aus der Fehlerrechnung: Sie gibt an, mit welcher Wahrscheinlichkeit ein normalverteilter Messwert
innerhalb eines Intervalls um den Mittelwert liegt. In der Diffusion beschreibt sie, wie eine scharfe Stufe der
Konzentration mit der Zeit verschmiert (Gl. 8.9 im Skript). Werte findet man in Tabellen, im Graphen (Bild 8.2b) oder mit
jedem Taschenrechner und Tabellenprogramm.
        `);
    }
}
