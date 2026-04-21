import { Injectable } from '@angular/core';
import { AggregatedMocks } from './survey.model';
import { Observable, of, delay } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SurveyAnalyticsMockService {
  /**
   * Returns generic aggregated survey data comparing user metrics to peers.
   */
  getAggregatedMocks(): Observable<AggregatedMocks> {
    const mockData: AggregatedMocks = {
      average_rankings: {
        'Enhanced Academic Support': 4.5,
        'Curriculum Flexibility': 2.3,
        'Industry Engagement and Practical Learning': 5.0,
        'Scheduling Flexibility': 3.1,
        'Student Feedback Mechanism': 6.2,
        'Resource Promotion and Awareness': 4.4,
        'Career Preparation and Networking': 1.8,
        'Alleviating the Housing Crisis': 7.1,
      },
      average_likerts: {
        'Enhancement of Academic Support Services': [5, 10, 15, 40, 30],
        'Flexibility in Major Requirements': [10, 20, 20, 30, 20],
        'Integration of Industry Professionals in Education': [2, 8, 10, 30, 50],
      },
    };
    return of(mockData).pipe(delay(300));
  }
}
