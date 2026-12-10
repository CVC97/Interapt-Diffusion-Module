import { Component, Input, Inject, PLATFORM_ID, computed, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { VirtualRunService } from '../../core/services/virtual-run';
import { MeasurementNo, READING_COLUMNS, Reading, readingRow, readingsCsv, sortedReadings } from '../diffusion-sim/run-engine';



// The virtual run's readings as a table: on the run's pages the readings of that page's measurements (each can be
// deleted, a misread value is part of measuring), on the Auswerten page all of them with a CSV download.
@Component({
    selector: 'app-run-table',
    standalone: true,
    templateUrl: './run-table.html',
    styleUrl: './run-table.css',
})
export class RunTable {
    private readonly shown = signal<MeasurementNo[]>([1, 2, 3, 4]);
    @Input() set measurements(value: MeasurementNo[]) { this.shown.set(value); }
    @Input() deletable = false;
    @Input() download = false;
    @Input() restartable = false;

    readonly columns = READING_COLUMNS;

    readonly rows = computed(() => {
        this.run.version();
        const shown = this.shown();
        return sortedReadings(this.run.readings().filter(r => shown.includes(r.measurement)));
    });

    private isBrowser: boolean;

    constructor(public run: VirtualRunService, @Inject(PLATFORM_ID) platformId: Object) {
        this.isBrowser = isPlatformBrowser(platformId);
    }

    cells(r: Reading): string[] {
        return readingRow(r);
    }

    remove(r: Reading) {
        this.run.remove(r.id);
    }

    restart() {
        if (!this.isBrowser) return;
        if (window.confirm('Alle Messwerte verwerfen und den virtuellen Versuch neu beginnen? Die Simulation verwendet dann einen neuen Wert für D.')) {
            this.run.restart();
        }
    }

    downloadCsv() {
        if (!this.isBrowser) return;
        const blob = new Blob([readingsCsv(this.run.readings())], { type: 'text/csv;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'diffusion_virtuell.csv';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
}
