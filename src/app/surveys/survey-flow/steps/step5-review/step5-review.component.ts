import { Component, ChangeDetectionStrategy, output, input, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Step5Animations } from './step5-review.animations';

/**
 * Dumb child component rendering the review and reflection step.
 * Displays the respondent's highest-ranked topic and prompts
 * for explanatory comments about ranking and Likert discrepancies.
 */
@Component({
  selector: 'app-step5-review',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './step5-review.component.html',
  styleUrl: './step5-review.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [Step5Animations],
})
export class Step5ReviewComponent implements OnInit {
  // --------------- INPUTS AND OUTPUTS ------------------

  /** Dynamic topics list for contextual display in review prompts */
  public readonly topics = input<string[]>([]);

  /** The topic the respondent ranked #1 */
  public readonly topRankedTopic = input<string>('None');

  /** The topic the respondent ranked last */
  public readonly bottomRankedTopic = input<string>('None');

  /** Optional initial data to restore previous step state */
  public readonly initialData = input<any>();

  /** Emits review comment data to the parent wrapper */
  public readonly updateForm = output<any>();

  // --------------- LOCAL UI STATE ----------------------

  /** Free-text comment about why the respondent ranked their top item #1 */
  public readonly rankDiscrepancy = signal<string>('');

  /** Free-text comment about a topic the respondent strongly disagreed with */
  public readonly likertDiscrepancy = signal<string>('');

  /** Free-text comment about a topic the respondent agrees with others on */
  public readonly rankAgreement = signal<string>('');

  ngOnInit() {
    const data = this.initialData();
    if (data && data.step5_review_comments) {
      if (data.step5_review_comments.rank_discrepancy) this.rankDiscrepancy.set(data.step5_review_comments.rank_discrepancy);
      if (data.step5_review_comments.likert_discrepancy) this.likertDiscrepancy.set(data.step5_review_comments.likert_discrepancy);
      if (data.step5_review_comments.rank_agreement) this.rankAgreement.set(data.step5_review_comments.rank_agreement);
    }
  }

  // --------------- COMPUTED DATA -----------------------

  // --------------- EVENT HANDLING ----------------------

  /** Emits the current review comments to the parent wrapper */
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
