import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { Numeric, judgeNumber, parseGermanNumber, slipHint } from './numeric';
import { ResultsTracking } from '../../../core/services/results-tracking';

describe('number question', () => {
    it('reads German and English decimals, and rejects units and text', () => {
        expect(parseGermanNumber('3,2')).toBe(3.2);
        expect(parseGermanNumber(' 3.25 ')).toBe(3.25);
        expect(parseGermanNumber('+4')).toBe(4);
        expect(parseGermanNumber('1.234,5')).toBe(1234.5);
        expect(parseGermanNumber('−2,5')).toBe(-2.5);
        expect(parseGermanNumber('4e-10')).toBe(4e-10);
        expect(parseGermanNumber('')).toBeNull();
        expect(parseGermanNumber('3,2 m²/s')).toBeNull();
        expect(parseGermanNumber('drei')).toBeNull();
    });

    it('accepts within the relative tolerance', () => {
        expect(judgeNumber(3.3, 3, 0.12)).toBe('correct');
        expect(judgeNumber(2.65, 3, 0.12)).toBe('correct');
        expect(judgeNumber(3.4, 3, 0.12)).toBe('incorrect');
        expect(judgeNumber(null, 3, 0.12)).toBe('invalid');
    });

    it('names a typical slip by its factor', () => {
        const hints = [{ factor: 4, message: 'Faktor 4' }, { factor: 0.25, message: 'Faktor 1/4' }];
        expect(slipHint(12.4, 3, hints)).toBe('Faktor 4');
        expect(slipHint(0.74, 3, hints)).toBe('Faktor 1/4');
        expect(slipHint(6, 3, hints)).toBeNull();
    });

    it('tracks the typed number as text and locks once correct', async () => {
        const tracking = { getQuestionResult: vi.fn().mockReturnValue(undefined), trackQuestionResult: vi.fn() };
        await TestBed.configureTestingModule({ imports: [Numeric], providers: [{ provide: ResultsTracking, useValue: tracking }] }).compileComponents();
        const fixture = TestBed.createComponent(Numeric);
        const inputs = {
            questionId: 'q', question: 'D?', unit: '·10<sup>−10</sup> m²/s', unitText: '·10⁻¹⁰ m²/s', tolerance: 0.1,
            reference: 3, correctAnswerText: 'aus Ihren Daten', containerId: 'c1', successMessage: 'ok',
            incorrectMessage: 'nein', noReferenceMessage: 'keine Daten',
        };
        for (const [k, v] of Object.entries(inputs)) fixture.componentRef.setInput(k, v);
        fixture.detectChanges();
        const c = fixture.componentInstance;
        c.evaluateAnswer();
        expect(tracking.trackQuestionResult).not.toHaveBeenCalled();
        c.value = '4,5';
        c.evaluateAnswer();
        expect(c.isCorrect).toBe(false);
        c.value = '3,1';
        c.evaluateAnswer();
        expect(c.isCorrect).toBe(true);
        expect(tracking.trackQuestionResult).toHaveBeenLastCalledWith('q', true, ['3,1'], ['tolerance'],
            expect.objectContaining({ selectedAnswerTexts: ['3,1 ·10⁻¹⁰ m²/s'], correctAnswerTexts: ['aus Ihren Daten'] }));
        c.evaluateAnswer();
        expect(tracking.trackQuestionResult).toHaveBeenCalledTimes(2);
    });

    it('says so when there is nothing to compare with yet', async () => {
        const tracking = { getQuestionResult: vi.fn().mockReturnValue(undefined), trackQuestionResult: vi.fn() };
        await TestBed.configureTestingModule({ imports: [Numeric], providers: [{ provide: ResultsTracking, useValue: tracking }] }).compileComponents();
        const fixture = TestBed.createComponent(Numeric);
        for (const [k, v] of Object.entries({ questionId: 'q', question: 'D?', unit: '', unitText: '', tolerance: 0.1, reference: null,
            correctAnswerText: '', containerId: 'c2', successMessage: '', incorrectMessage: '', noReferenceMessage: 'keine Daten' })) {
            fixture.componentRef.setInput(k, v);
        }
        fixture.detectChanges();
        fixture.componentInstance.value = '3';
        fixture.componentInstance.evaluateAnswer();
        expect(fixture.componentInstance.resultMessage.toString()).toContain('keine Daten');
        expect(tracking.trackQuestionResult).not.toHaveBeenCalled();
    });
});
