import { Component, ChangeDetectionStrategy, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SurveysCollectionStore } from '../../core/store/surveys-collection/surveys-collection.store';
import { SurveyDefinition } from '../../core/store/surveys-collection/surveys-collection.model';
import { Firestore, doc, setDoc } from '@angular/fire/firestore';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { Step1FormComponent } from './steps/step1-form/step1-form.component';
import { Step2FeedbackComponent } from './steps/step2-feedback/step2-feedback.component';
import { Step3RankingComponent } from './steps/step3-ranking/step3-ranking.component';
import { Step4LikertComponent } from './steps/step4-likert/step4-likert.component';
import { Step5ReviewComponent } from './steps/step5-review/step5-review.component';
import { SurveyWrapperAnimations } from './survey-wrapper.animations';

/**
 * Smart Component orchestrating the 5-step template survey flow.
 * Reads a SurveyDefinition from Firestore via the collection store,
 * then pipes dynamic data (q3Prompt, q4Prompt, topics[]) into each
 * step component. Collects answers and writes responses back to Firestore.
 */
@Component({
  selector: 'app-survey-wrapper',
  standalone: true,
  imports: [
    CommonModule, RouterModule, FormsModule, NavbarComponent,
    Step1FormComponent, Step2FeedbackComponent, Step3RankingComponent,
    Step4LikertComponent, Step5ReviewComponent,
  ],
  templateUrl: './survey-wrapper.component.html',
  styleUrl: './survey-wrapper.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [SurveyWrapperAnimations],
})
export class SurveyWrapperComponent {
  // --------------- INPUTS AND OUTPUTS ------------------

  // --------------- LOCAL UI STATE ----------------------
  public readonly store = inject(SurveysCollectionStore);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly firestore = inject(Firestore);

  private readonly id = this.route.snapshot.paramMap.get('id');

  /** The current step index (0-based, 5 steps total) */
  public readonly currentStepIndex = signal<number>(0);

  /** Accumulated answers across all steps */
  public readonly answers = signal<Record<string, any>>({});

  /** Whether the survey has been successfully submitted */
  public readonly isCompleted = signal<boolean>(false);

  // --------------- COMPUTED DATA -----------------------

  /** Reactively resolve the survey definition from the store by route ID */
  public readonly survey = computed(() => this.store.surveys().find(s => s.metadata.id === this.id) || null);

  /** Computed topic the respondent ranked #1 (for Step 5 display) */
  public readonly topRankedTopic = computed(() => {
    const list = this.answers()['step3_ranking'];
    return (list && list.length > 0) ? list[0] : 'None';
  });

  /** Computed topic the respondent ranked last (for Step 5 display) */
  public readonly bottomRankedTopic = computed(() => {
    const list = this.answers()['step3_ranking'];
    return (list && list.length > 0) ? list[list.length - 1] : 'None';
  });

  // --------------- EVENT HANDLING ----------------------

  /** Advances to the next step, or submits on the final step */
  onNext(): void {
    const s = this.survey();
    if (!s) return;
    if (this.currentStepIndex() < 4) {
      this.currentStepIndex.update(v => v + 1);
    } else {
      this.submitSurvey(s);
    }
  }

  /** Navigates to the previous step */
  onPrevious(): void {
    if (this.currentStepIndex() > 0) {
      this.currentStepIndex.update(v => v - 1);
    }
  }

  /** Merges partial answer data from a child step component */
  updateAnswers(newData: any): void {
    this.answers.update(prev => ({ ...prev, ...newData }));
  }

  // --------------- OTHER -------------------------------

  /** Writes the collected response payload to the Firestore `responses` collection */
  async submitSurvey(s: SurveyDefinition): Promise<void> {
    if (!this.store.currentUserUid()) return;

    const responseId = crypto.randomUUID();
    const payload = {
      id: responseId,
      surveyId: s.metadata.id,
      respondentId: this.store.currentUserUid(),
      answers: this.answers(),
      submittedAt: new Date().toISOString(),
    };

    const docRef = doc(this.firestore, `responses/${responseId}`);
    try {
      await setDoc(docRef, payload);
      this.isCompleted.set(true);
    } catch (e) {
      console.error(e);
      alert('Error submitting survey');
    }
  }

  // --------------- LOAD AND CLEANUP --------------------
}
