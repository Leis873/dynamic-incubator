import { Component, ChangeDetectionStrategy, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Step1Animations } from './step1-form.animations';
import { SurveyResponse } from '../../../../core/store/survey/survey.model';

@Component({
  selector: 'app-step1-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './step1-form.component.html',
  styleUrl: './step1-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [Step1Animations],
})
export class Step1FormComponent {
  // --------------- INPUTS AND OUTPUTS ------------------
  public readonly updateForm = output<Partial<SurveyResponse>>();

  // --------------- LOCAL UI STATE ----------------------
  public readonly firstName = signal<string>('');
  public readonly lastName = signal<string>('');
  public readonly email = signal<string>('');
  public readonly feedback = signal<string>('');

  // --------------- COMPUTED DATA -----------------------

  // --------------- EVENT HANDLING ----------------------
  onInputChanged(): void {
    this.updateForm.emit({
      step1_profile: {
        first_name: this.firstName(),
        last_name: this.lastName(),
        email: this.email(),
      },
      step1_feedback: this.feedback(),
    });
  }

  // --------------- OTHER -------------------------------

  // --------------- LOAD AND CLEANUP --------------------
}
