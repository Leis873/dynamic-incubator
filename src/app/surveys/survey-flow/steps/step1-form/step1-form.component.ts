import { Component, ChangeDetectionStrategy, output, input, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Step1Animations } from './step1-form.animations';

/**
 * Dumb child component rendering the first page of the survey template.
 * Displays locked Q1 (Name) and Q2 (Email) fields, plus the creator-customizable
 * Q3 short text field. Emits partial answer data to the parent wrapper.
 */
@Component({
  selector: 'app-step1-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './step1-form.component.html',
  styleUrl: './step1-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [Step1Animations],
})
export class Step1FormComponent implements OnInit {
  // --------------- INPUTS AND OUTPUTS ------------------

  /** The customizable prompt text for Question 3, defined by the survey creator */
  public readonly q3Prompt = input<string>('');

  /** Emits partial answer data to the parent wrapper on each input change */
  public readonly updateForm = output<Record<string, string>>();

  // --------------- LOCAL UI STATE ----------------------

  /** Optional initial data to restore previous step state */
  public readonly initialData = input<Partial<{ name: string; email: string; q3_feedback: string }>>();

  /** Respondent's full name */
  public readonly fullName = signal<string>('');

  /** Respondent's email address */
  public readonly email = signal<string>('');

  /** Respondent's short text answer for Q3 */
  public readonly feedback = signal<string>('');

  ngOnInit() {
    const data = this.initialData();
    if (data) {
      if (data.name) this.fullName.set(data.name);
      if (data.email) this.email.set(data.email);
      if (data.q3_feedback) this.feedback.set(data.q3_feedback);
    }
  }

  // --------------- COMPUTED DATA -----------------------

  // --------------- EVENT HANDLING ----------------------

  /** Emits the current form state to the parent wrapper */
  onInputChanged(): void {
    this.updateForm.emit({
      name: this.fullName(),
      email: this.email(),
      q3_feedback: this.feedback(),
    });
  }

  // --------------- OTHER -------------------------------

  // --------------- LOAD AND CLEANUP --------------------
}
