import { AfterViewInit, Directive, HostListener, OnDestroy, OnInit, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Subscription } from 'rxjs';
import { ResultsTracking } from '../../core/services/results-tracking';
import { GlossaryOverlay } from '../../shared/glossary-overlay/glossary-overlay.service';
import { DevModeService } from '../../core/services/dev-mode';
import { SimGateService } from '../../core/services/sim-gate';
import { EffortRating } from '../../core/services/effort-rating';
import { AnyQuestion } from '../../shared/evaluation/question.types';

declare global {
    interface Window { MathJax: any; }
}

export interface PageLink {
    route: string;
    page?: string;
    label: string;          // the button's text: "Weiter zur …" / "Zurück zur …"
}



// What every learning page of this module does, written once (precession's pages repeat it in each component):
// sub-pages via ?page=N, the content strings as trusted HTML, MathJax after each change, glossary and route links in
// the text, question tracking per route, the effort pop-up on the unit's last "Weiter", and the way back and on.
// A page sets its route data and content and writes its template. design_notes.md, section 9.
@Directive()
export abstract class LearningPage implements OnInit, AfterViewInit, OnDestroy {
    abstract readonly moduleId: string;             // results-tracking module, '<route>-module'
    abstract readonly pageCount: number;
    abstract readonly back: PageLink | null;        // before sub-page 1 (dev mode only, as in precession)
    abstract readonly forward: PageLink;            // after the last sub-page
    readonly effortUnit: string | null = null;      // EFFORT_UNITS key, asked on the last "Weiter"
    protected abstract readonly content: Record<string, string>;
    abstract readonly questions: Record<string, AnyQuestion>;

    readonly page = signal(1);
    html: Record<string, SafeHtml> = {};
    solved: Record<string, boolean> = {};

    protected readonly route = inject(ActivatedRoute);
    protected readonly router = inject(Router);
    protected readonly tracking = inject(ResultsTracking);
    readonly devMode = inject(DevModeService);
    readonly simGate = inject(SimGateService);
    private readonly sanitizer = inject(DomSanitizer);
    private readonly glossaryOverlay = inject(GlossaryOverlay);
    private readonly effortRating = inject(EffortRating);
    private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

    private mathJaxTimeout: ReturnType<typeof setTimeout> | null = null;
    private pageSub: Subscription | null = null;

    ngOnInit() {
        this.pageSub = this.route.queryParams.subscribe(params => {
            const n = Number(params['page']);
            if (Number.isInteger(n) && n >= 1 && n <= this.pageCount) {
                this.page.set(n);
                this.renderMath();
            }
        });
        this.tracking.startModule(this.moduleId);
        for (const [key, q] of Object.entries(this.questions)) this.solved[key] = this.tracking.isQuestionCompleted(q.questionId);
        for (const [key, s] of Object.entries(this.content)) {
            if (typeof s === 'string') this.html[key] = this.sanitizer.bypassSecurityTrustHtml(s);
        }
    }

    ngAfterViewInit() {
        this.renderMath();
    }

    ngOnDestroy() {
        this.pageSub?.unsubscribe();
        if (this.mathJaxTimeout !== null) clearTimeout(this.mathJaxTimeout);
        this.tracking.endModule();
    }

    onAnswered(key: string, isCorrect: boolean) {
        this.solved[key] = isCorrect;
    }

    /** "Weiter" is greyed out until the embed's gate is reached (never hidden); dev mode releases it */
    gate(presetId: string): boolean {
        return this.simGate.isReached(presetId) || this.devMode.isEnabled;
    }

    @HostListener('click', ['$event'])
    onLink(event: MouseEvent) {
        const target = event.target as HTMLElement | null;
        const routeLink = target?.closest('a[data-route]') as HTMLAnchorElement | null;
        if (routeLink) {
            event.preventDefault();
            const rawQuery = routeLink.getAttribute('data-query');
            const queryParams = rawQuery ? Object.fromEntries(new URLSearchParams(rawQuery)) : undefined;
            this.router.navigate([routeLink.getAttribute('data-route')!], { queryParams });
            return;
        }
        const link = target?.closest('a[data-glossary]') as HTMLAnchorElement | null;
        if (link) this.glossaryOverlay.open(link.getAttribute('data-glossary')!);
    }

    renderMath() {
        if (!this.isBrowser) return;
        if (this.mathJaxTimeout !== null) clearTimeout(this.mathJaxTimeout);
        this.mathJaxTimeout = setTimeout(() => {
            this.mathJaxTimeout = null;
            if (window.MathJax?.typesetPromise) window.MathJax.typesetPromise();
        }, 100);
    }

    get isFirstPage(): boolean { return this.page() === 1; }
    get isLastPage(): boolean { return this.page() === this.pageCount; }

    private show(n: number) {
        if (this.isBrowser) window.scrollTo({ top: 0, behavior: 'smooth' });
        this.page.set(n);
        this.router.navigate([], { relativeTo: this.route, queryParams: { page: String(n) }, queryParamsHandling: 'merge', replaceUrl: true });
        this.renderMath();
    }

    protected go(link: PageLink) {
        if (this.isBrowser) window.scrollTo({ top: 0, behavior: 'smooth' });
        this.router.navigate([link.route], link.page ? { queryParams: { page: link.page } } : {});
    }

    goBack() {
        if (this.page() > 1) this.show(this.page() - 1);
        else if (this.back) this.go(this.back);
    }

    goForward() {
        if (this.page() < this.pageCount) {
            this.show(this.page() + 1);
            return;
        }
        if (this.effortUnit) this.effortRating.rateThen(this.effortUnit, () => this.go(this.forward));
        else this.go(this.forward);
    }
}
