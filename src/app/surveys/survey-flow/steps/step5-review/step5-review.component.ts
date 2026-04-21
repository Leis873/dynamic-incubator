import { Component, ChangeDetectionStrategy, output, input, computed, signal, effect, untracked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Step5Animations } from './step5-review.animations';
import { SurveyResponse, AggregatedMocks } from '../../../../core/store/survey/survey.model';

@Component({
  selector: 'app-step5-review',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './step5-review.component.html',
  styleUrl: './step5-review.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [Step5Animations],
})
export class Step5ReviewComponent {
  // --------------- INPUTS AND OUTPUTS ------------------
  public readonly response = input.required<SurveyResponse>();
  public readonly mockData = input.required<AggregatedMocks | null>();
  public readonly updateForm = output<Partial<SurveyResponse>>();

  // --------------- LOCAL UI STATE ----------------------
  public readonly rankDiscrepancy = signal<string>('');
  public readonly likertDiscrepancy = signal<string>('');
  public readonly rankAgreement = signal<string>('');

  // --------------- COMPUTED DATA -----------------------
  public readonly myTopRank = computed(() => {
    const list = this.response().step3_ranking;
    return list && list.length > 0 ? list[0] : 'None';
  });

  public readonly averageTopRank = computed(() => {
    const mocks = this.mockData();
    if (!mocks) return '...';
    // Find key with lowest sort average logic skipped for mock UI brevity
    return 'Alleviating the Housing Crisis';
  });

  // --------------- EVENT HANDLING ----------------------
  onInputChanged(): void {
    this.updateForm.emit({
      step5_review_comments: {
        rank_discrepancy: this.rankDiscrepancy(),
        likert_discrepancy: this.likertDiscrepancy(),
        rank_agreement: this.rankAgreement(),
      },
    });
  }

  // --------------- OTHER -------------------------------

  // --------------- LOAD AND CLEANUP --------------------
}
