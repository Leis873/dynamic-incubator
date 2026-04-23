import { Component, ChangeDetectionStrategy, output, input, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Step2Animations } from './step2-feedback.animations';

/**
 * Dumb child component rendering the second page of the survey template.
 * Displays the creator-customizable Q4 long text field.
 */
@Component({
  selector: 'app-step2-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './step2-feedback.component.html',
  styleUrl: './step2-feedback.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [Step2Animations],
})
export class Step2FeedbackComponent implements OnInit {
  // --------------- INPUTS AND OUTPUTS ------------------

  /** The customizable prompt text for Question 4, defined by the survey creator */
  public readonly q4Prompt = input<string>('');

  /** Emits partial answer data to the parent wrapper */
  public readonly updateForm = output<Record<string, string>>();

  // --------------- LOCAL UI STATE ----------------------

  /** Optional initial data to restore previous step state */
  public readonly initialData = input<Partial<{ q4_feedback: string }>>();

  /** Respondent's long text answer for Q4 */
  public readonly feedback = signal<string>('');

  ngOnInit() {
    const data = this.initialData();
    if (data && data.q4_feedback) {
      this.feedback.set(data.q4_feedback);
    }
  }

  // --------------- COMPUTED DATA -----------------------

  // --------------- EVENT HANDLING ----------------------

  /** Emits the current form state to the parent wrapper */
  onInputChanged(): void {
    this.updateForm.emit({
      q4_feedback: this.feedback(),
    });
  }

  // --------------- OTHER -------------------------------

  // --------------- LOAD AND CLEANUP --------------------
}
