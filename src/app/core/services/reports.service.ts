import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Report } from '../../models/report.model';
import { MOCK_REPORTS } from '../../mock-data/reports';

// Mutable in-memory list so generateReport() results survive query invalidation.
let reports: Report[] = [...MOCK_REPORTS];

@Injectable({ providedIn: 'root' })
export class ReportsService {
  getAll(): Observable<Report[]> {
    return of([...reports]);
  }

  generateReport(): Observable<Report> {
    const next = Math.floor(Math.random() * 900) + 100;
    const newReport: Report = {
      id:            `RPT-${Date.now()}`,
      name:          `Custom Report RPT-${next}`,
      period:        'Q1 2026',
      generatedDate: new Date().toISOString(),
      status:        'processing',
    };
    reports = [...reports, newReport];
    return of(newReport);
  }
}
