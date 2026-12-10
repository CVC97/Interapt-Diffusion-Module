import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-continuity-equation',
    standalone: true,
    templateUrl: './continuity-equation.html',
    styleUrl: './continuity-equation.css',
})
export class ContinuityEquation extends GlossaryBase {
    continuityEquationText!: SafeHtml;
    continuityEquationFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.continuityEquationText = this.sanitizer.bypassSecurityTrustHtml(`
Die Bilanz für eine Größe, die weder entsteht noch verschwindet, wie die Menge des Farbstoffs.
        `);

        this.continuityEquationFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Betrachtet man eine dünne Schicht zwischen $x$ und $x + \\mathrm{d}x$, so ändert sich ihr Inhalt nur durch den Strom
$j$, der oben hinein- und unten hinausfließt. In einer Dimension:
$$\\frac{\\partial c}{\\partial t} = -\\frac{\\partial j}{\\partial x}, \\qquad \\text{in drei Dimensionen} \\quad \\frac{\\partial c}{\\partial t} = -\\nabla\\cdot\\vec{j}.$$
Dieselbe Gleichung beschreibt die Erhaltung der elektrischen Ladung oder der Masse einer strömenden Flüssigkeit. Zusammen
mit dem 1. Fickschen Gesetz ergibt sie das 2. Ficksche Gesetz.
        `);
    }
}
