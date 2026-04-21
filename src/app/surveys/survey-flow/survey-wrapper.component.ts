import { Component, ChangeDetectionStrategy, inject, computed, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SurveyStore } from '../../core/store/survey/survey.store';
import { SurveyAnalyticsMockService } from '../../core/store/survey/analytics.mock.service';
import { AggregatedMocks, SurveyResponse } from '../../core/store/survey/survey.model';
import { Step1FormComponent } from './steps/step1-form/step1-form.component';
import { Step2FeedbackComponent } from './steps/step2-feedback/step2-feedback.component';
import { Step3RankingComponent } from './steps/step3-ranking/step3-ranking.component';
import { Step4LikertComponent } from './steps/step4-likert/step4-likert.component';
import { Step5ReviewComponent } from './steps/step5-review/step5-review.component';
import { StepSuccessComponent } from './steps/step-success/step-success.component';
import { SurveyWrapperAnimations } from './survey-wrapper.animations';

/**
 * Smart Component orchestrating the 5-step survey flow.
 */
@Component({
  selector: 'app-survey-wrapper',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    Step1FormComponent,
    Step2FeedbackComponent,
    Step3RankingComponent,
    Step4LikertComponent,
    Step5ReviewComponent,
    StepSuccessComponent,
  ],
  templateUrl: './survey-wrapper.component.html',
  styleUrl: './survey-wrapper.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [SurveyWrapperAnimations],
})
export class SurveyWrapperComponent implements OnInit {
  // --------------- INPUTS AND OUTPUTS ------------------

  // --------------- LOCAL UI STATE ----------------------

  // --------------- COMPUTED DATA -----------------------
  public readonly store = inject(SurveyStore);
  private readonly analyticsMock = inject(SurveyAnalyticsMockService);

  /** Computes whether to show the success screen based on store completion status */
  public readonly isCompleted = computed(() => this.store.session().is_completed);
  public readonly currentStep = computed(() => this.store.session().current_step);
  public readonly mockData = signal<AggregatedMocks | null>(null);

  // --------------- EVENT HANDLING ----------------------

  ngOnInit(): void {
    this.analyticsMock.getAggregatedMocks().subscribe((data) => {
      this.mockData.set(data);
    });
  }

  /** Handles navigation to the previous step */
  onPrevious(): void {
    this.store.previousStep();
  }

  /** Handles navigation to the next step */
  onNext(): void {
    if (this.currentStep() === 5) {
      this.store.completeSurvey();
    } else {
      this.store.nextStep();
    }
  }

  /** Handles logout action from header */
  onLogout(): void {
    // Integrate with UserContextStore later as needed
    console.log('Logout clicked');
  }

  // --------------- OTHER -------------------------------

  // --------------- LOAD AND CLEANUP --------------------
}
