import { Component, OnInit, OnDestroy, HostBinding, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { DevModeService } from '../../core/services/dev-mode';
import { NavDrawerService } from '../../core/services/nav-drawer';
import { VisitedPages } from '../../core/services/visited-pages';
import { SEGMENTS, OPTIONAL_SEGMENTS, SegmentDef, SubpageItem } from './segments';
import { SideDock } from '../side-dock/side-dock';


// the Abschluss's two sub-pages: the unclear marks first, then the Lernpfad (tar-diffusion.ts)
const TARGET_ROUTE = '/target/tar-diffusion';
export const TARGET_SUBPAGES: SubpageItem[] = [
    { label: '(1/2) - Offene Stellen', route: TARGET_ROUTE, queryParams: { page: '1' } },
    { label: '(2/2) - Lernpfad', route: TARGET_ROUTE, queryParams: { page: '2' } },
];


@Component({
    selector: 'app-nav-bar',
    standalone: true,
    imports: [CommonModule, SideDock],
    templateUrl: './nav-bar.html',
    styleUrl: './nav-bar.css'
})
export class NavBar implements OnInit, OnDestroy {
    activeSegment: string | null = null;

    readonly segments = SEGMENTS;
    readonly optionalSegments = OPTIONAL_SEGMENTS;
    readonly targetSubpages = TARGET_SUBPAGES;

    private routerSub: Subscription | null = null;

    constructor(
        public router: Router,
        public devMode: DevModeService,
        public drawer: NavDrawerService,
        private visited: VisitedPages
    ) {}

    ngOnInit() {
        this.updateFromUrl(this.router.url);

        this.routerSub = this.router.events
            .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
            .subscribe(e => {
                this.updateFromUrl(e.urlAfterRedirects);
                this.drawer.close();
            });
    }

    @HostListener('document:keydown.escape')
    onEscape() {
        this.drawer.close();
    }

    ngOnDestroy() {
        this.routerSub?.unsubscribe();
    }

    private updateFromUrl(url: string) {
        this.activeSegment = this.segmentFromUrl(url);
    }

    segmentFromUrl(url: string): string | null {
        const path = url.split('?')[0];
        if (path === '/' || path === '') return 'home';
        // a chapter may span several routes (Die Messung: p4 and p5)
        const segment = [...SEGMENTS, ...OPTIONAL_SEGMENTS].find(seg => seg.subpages.some(sub => sub.route === path));
        if (segment) return segment.id;
        if (path.startsWith('/target/')) return 'target';
        return null;
    }

    // the path is linear: every page already visited (or any page in dev mode) can be opened again
    canOpen(sub: SubpageItem): boolean {
        return this.devMode.isEnabled || this.visited.has(sub.route, sub.queryParams?.['page']);
    }

    canOpenSegment(seg: SegmentDef): boolean {
        return !!seg.subpages[0] && this.canOpen(seg.subpages[0]);
    }

    isSubpageActive(sub: SubpageItem): boolean {
        const url = this.router.url;
        const path = url.split('?')[0];
        if (path !== sub.route) return false;
        if (sub.queryParams?.['page']) {
            const match = url.match(/[?&]page=([^&]*)/);
            const activePage = match ? match[1] : '1'; // no param → component defaults to page 1
            return activePage === sub.queryParams['page'];
        }
        return true;
    }

    navigateToSubpage(sub: SubpageItem) {
        if (!this.canOpen(sub)) return;
        this.router.navigate([sub.route], { queryParams: sub.queryParams ?? {} });
    }

    onSegmentClick(seg: SegmentDef) {
        if (!this.canOpenSegment(seg)) return;
        this.navigateToSubpage(seg.subpages[0]);
    }

    // outside dev mode an optional segment (and its group headline) only shows while it is open (as in Pohl)
    isOptionalVisible(seg: SegmentDef): boolean {
        return this.devMode.isEnabled || this.activeSegment === seg.id;
    }

    get hasVisibleOptional(): boolean {
        return OPTIONAL_SEGMENTS.some(seg => this.isOptionalVisible(seg));
    }

    get isHomeClickable(): boolean {
        return this.devMode.isEnabled || this.visited.has('/');
    }

    goHome() {
        if (!this.isHomeClickable) return;
        this.router.navigate(['/']);
    }

    get targetRoute(): string {
        return TARGET_ROUTE;
    }

    @HostBinding('style.visibility')
    get hostVisibility(): string {
        return (this.activeSegment === 'home') ? 'hidden' : '';
    }

    // the page grid drops the nav's column for this (styles.css)
    @HostBinding('class.nav-hidden')
    get isHidden(): boolean {
        return this.activeSegment === 'home';
    }

    get isTargetClickable(): boolean {
        return this.devMode.isEnabled || this.activeSegment === 'target' || this.visited.has(this.targetRoute);
    }

    goTarget() {
        if (this.isTargetClickable) {
            this.router.navigate([this.targetRoute]);
        }
    }
}
