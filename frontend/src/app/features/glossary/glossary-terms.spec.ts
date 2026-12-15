import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { GLOSSARY_TERMS } from './glossary-terms';

// Only the learning pages handle clicks on glossary links. Inside an entry (overlay or own route) a link is dead.
describe('glossary entries', () => {
    for (const term of GLOSSARY_TERMS) {
        it(`contains no glossary link: ${term.slug}`, () => {
            TestBed.configureTestingModule({ providers: [provideRouter([])] });
            const fixture = TestBed.createComponent(term.component);
            fixture.detectChanges();
            const el = fixture.nativeElement as HTMLElement;
            expect(el.textContent!.trim()).not.toBe('');
            expect([...el.querySelectorAll('[data-glossary], .glossary-link')].map(a => a.textContent)).toEqual([]);
        });
    }
});
