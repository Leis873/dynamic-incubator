import { Component, ChangeDetectionStrategy, output, input, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Step4Animations } from './step4-likert.animations';

/**
 * Dumb child component rendering the Likert scale matrix step.
 * Receives the creator-defined topics list and renders a 5-point
 * agreement scale for each topic.
 */
@Component({
  selector: 'app-step4-likert',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './step4-likert.component.html',
  styleUrl: './step4-likert.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [Step4Animations],
})
export class Step4LikertComponent implements OnInit {
  // --------------- INPUTS AND OUTPUTS ------------------

  /** Dynamic topics defined by the survey creator, used as Likert scale rows */
  public readonly topics = input<string[]>([]);

  /** Emits the current Likert selections to the parent wrapper */
  public readonly updateForm = output<Record<string, number[]>>();

  // --------------- LOCAL UI STATE ----------------------

  /** Optional initial data to restore previous step state */
  public readonly initialData = input<Partial<{ q5_likert: number[] }>>();

  /** Array tracking the selected Likert value per topic (1–5 scale) */
  public readonly answers = signal<number[]>([]);

  ngOnInit() {
    const data = this.initialData();
    if (data && data.q5_likert && data.q5_likert.length > 0) {
      this.answers.set([...data.q5_likert]);
    }
  }

  // --------------- COMPUTED DATA -----------------------

  /** The 5-point Likert scale options */
  public readonly options = [
    { value: 1, label: 'Strongly Disagree' },
    { value: 2, label: 'Somewhat Disagree' },
    { value: 3, label: 'Neutral' },
    { value: 4, label: 'Somewhat Agree' },
    { value: 5, label: 'Strongly Agree' },
  ];

  // --------------- EVENT HANDLING ----------------------

  /** Retrieves the current answer for a given topic index */
  getAnswer(index: number): number {
    return this.answers()[index] || 0;
  }

  /** Sets the Likert value for a specific topic index and emits */
  setAnswer(index: number, value: number): void {
    const nextAnswers = [...this.answers()];
    nextAnswers[index] = value;
    this.answers.set(nextAnswers);
    this.onInputChanged();
  }

  /** Emits the full Likert answer set to the parent wrapper */
  onInputChanged(): void {
    this.updateForm.emit({
      q5_likert: this.answers(),
    });
  }

  // --------------- OTHER -------------------------------

  // --------------- LOAD AND CLEANUP --------------------
}
