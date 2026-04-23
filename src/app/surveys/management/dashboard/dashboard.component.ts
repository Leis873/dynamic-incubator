import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SurveysCollectionStore } from '../../../core/store/surveys-collection/surveys-collection.store';
import { SurveyCardComponent } from './survey-card/survey-card.component';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [SurveyCardComponent, NavbarComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent implements OnInit {
  store = inject(SurveysCollectionStore);
  router = inject(Router);

  ngOnInit() {
    this.store.loadSurveys();
  }

  onCreateNew() {
    this.router.navigate(['/surveys/create']);
  }

  onTakeSurvey(id: string) {
    this.router.navigate(['/surveys/take', id]);
  }
  
  onEditSurvey(id: string) {
    this.router.navigate(['/surveys/edit', id]);
  }
  
  onDeleteSurvey(id: string) {
    if (confirm('Are you sure you want to delete this survey?')) {
      this.store.deleteSurvey(id);
    }
  }
}
