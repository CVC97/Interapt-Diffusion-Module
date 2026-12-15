import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { describe, it, expect, beforeEach } from 'vitest';
import { DevModeService } from '../../core/services/dev-mode';
import { VisitedPages } from '../../core/services/visited-pages';
import { NavBar } from './nav-bar';

@Component({ template: '' })
class EmptyPage {}

// inside a parent, as in the app: the host bindings of a fixture's root component aren't refreshed
@Component({ imports: [NavBar], template: '<app-nav-bar></app-nav-bar>' })
class Parent {}

describe('NavBar', () => {
    let fixture: ComponentFixture<Parent>;
    let router: Router;
    let devMode: { isEnabled: boolean };
    let visited: Set<string>;

    const row = (label: string): HTMLButtonElement => {
        const rows = [...fixture.nativeElement.querySelectorAll('button')] as HTMLButtonElement[];
        const found = rows.find(button => button.textContent!.includes(label));
        if (!found) throw new Error(`no row "${label}"`);
        return found;
    };

    const openAt = async (url: string) => {
        await router.navigateByUrl(url);
        fixture.detectChanges();
        await fixture.whenStable();
        fixture.detectChanges();
    };

    beforeEach(() => {
        devMode = { isEnabled: false };
        visited = new Set(['/|1', '/learning/p1-setup|1', '/learning/p3-fick|1', '/learning/p3-fick|2']);
        TestBed.configureTestingModule({
            imports: [NavBar],
            providers: [
                provideRouter([{ path: '**', component: EmptyPage }]),
                { provide: DevModeService, useValue: devMode },
                { provide: VisitedPages, useValue: { has: (path: string, page = '1') => visited.has(`${path}|${page}`) } },
            ]
        });
        router = TestBed.inject(Router);
        fixture = TestBed.createComponent(Parent);
    });

    it('locks a row that was not visited: disabled and without the box', async () => {
        await openAt('/learning/p3-fick?page=2');
        expect(row('Die Messung').disabled).toBe(true);
        expect(row('Die Messung').classList).not.toContain('nav-row--open');
        expect(row('Abschluss').disabled).toBe(true);
        expect(row('(4/4) - Von der Steigung zu D').disabled).toBe(true);
    });

    it('opens a visited row', async () => {
        await openAt('/learning/p3-fick?page=2');
        expect(row('Einstieg').disabled).toBe(false);
        expect(row('Einstieg').classList).toContain('nav-row--open');

        row('Einstieg').click();
        await fixture.whenStable();
        expect(router.url).toBe('/learning/p1-setup?page=1');
    });

    it('does not navigate from a locked row', async () => {
        await openAt('/learning/p3-fick?page=2');
        row('Die Messung').click();
        await fixture.whenStable();
        expect(router.url).toBe('/learning/p3-fick?page=2');
    });

    it('marks the current segment and sub-page', async () => {
        await openAt('/learning/p3-fick?page=2');
        expect(row('Ficksche Gesetze').getAttribute('aria-current')).toBe('step');
        expect(row('Ficksche Gesetze').classList).toContain('nav-row--active');
        expect(row('(2/4)').getAttribute('aria-current')).toBe('page');
        expect(row('(1/4)').getAttribute('aria-current')).toBeNull();
        expect(row('Teilchenmodell').getAttribute('aria-current')).toBeNull();
    });

    it('numbers the segments in the markers, not in the labels', async () => {
        await openAt('/learning/p3-fick?page=2');
        const markers = [...fixture.nativeElement.querySelectorAll('.seg-list > .nav-row .nav-marker')] as HTMLElement[];
        expect(markers.map(marker => marker.textContent!.trim())).toEqual(['1', '2', '3', '']);
        expect(row('Einstieg').textContent).not.toContain('1.');
    });

    it('draws the stopwatch in place of a number', async () => {
        await openAt('/learning/p3-fick?page=2');
        expect(row('Die Messung').querySelector('.nav-marker svg')).not.toBeNull();
    });

    it('spans Die Messung over both routes: p5\'s pages are its (4/5) and (5/5)', async () => {
        visited.add('/learning/p4-bridge|1');
        visited.add('/learning/p5-measurement|1');
        await openAt('/learning/p5-measurement?page=1');
        expect(row('Die Messung').getAttribute('aria-current')).toBe('step');
        expect(row('(4/5) - Zwei Küvetten').getAttribute('aria-current')).toBe('page');
        expect(row('(1/5) - Licht und Konzentration').disabled).toBe(false);
        expect(row('(5/5) - Das Profil messen').disabled).toBe(true);
    });

    it('keeps the optional virtual run out of the nav while it is not open', async () => {
        visited.add('/learning/p6-virtual-run|1');
        await openAt('/learning/p3-fick?page=2');
        expect(fixture.nativeElement.querySelector('.nav-group-title')).toBeNull();
        expect(fixture.nativeElement.textContent).not.toContain('Virtueller Versuch');
    });

    it('shows the virtual run off the line, without a marker, while it is open', async () => {
        visited.add('/learning/p6-virtual-run|1');
        await openAt('/learning/p6-virtual-run?page=1');
        expect(fixture.nativeElement.querySelector('.nav-group-title').textContent).toContain('Optional');
        expect(row('Virtueller Versuch').getAttribute('aria-current')).toBe('step');
        expect(row('Virtueller Versuch').classList).toContain('nav-row--plain');
        expect(row('Virtueller Versuch').querySelector('.nav-marker')).toBeNull();
        expect(row('(1/4) - Messung (1) und (2)').getAttribute('aria-current')).toBe('page');
    });

    it('opens everything in dev mode, the optional virtual run included', async () => {
        devMode.isEnabled = true;
        await openAt('/learning/p3-fick?page=2');
        expect(row('Die Messung').disabled).toBe(false);
        expect(row('Virtueller Versuch').disabled).toBe(false);
        expect(row('Abschluss').disabled).toBe(false);
        expect(row('(4/4) - Von der Steigung zu D').disabled).toBe(false);
    });

    it('frees the column on the start page', async () => {
        await openAt('/');
        expect(fixture.nativeElement.querySelector('app-nav-bar').classList).toContain('nav-hidden');
    });

    it('keeps the column on the other pages', async () => {
        await openAt('/learning/p1-setup?page=1');
        expect(fixture.nativeElement.querySelector('app-nav-bar').classList).not.toContain('nav-hidden');
    });

    it('shows the Abschluss\'s two sub-pages, the second open once visited', async () => {
        visited.add('/target/tar-diffusion|1');
        await openAt('/target/tar-diffusion');
        expect(row('(1/2) - Offene Stellen').getAttribute('aria-current')).toBe('page');
        expect(row('(2/2) - Lernpfad').disabled).toBe(true);
    });

    it('opens the Abschluss\'s first sub-page from the second', async () => {
        visited.add('/target/tar-diffusion|1');
        visited.add('/target/tar-diffusion|2');
        await openAt('/target/tar-diffusion?page=2');
        expect(row('(2/2) - Lernpfad').getAttribute('aria-current')).toBe('page');
        expect(row('(1/2) - Offene Stellen').disabled).toBe(false);
    });
});
