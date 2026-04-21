import { Component, ChangeDetectionStrategy, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Step2Animations } from './step2-feedback.animations';
import { SurveyResponse } from '../../../../core/store/survey/survey.model';

@Component({
  selector: 'app-step2-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './step2-feedback.component.html',
  styleUrl: './step2-feedback.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [Step2Animations],
})
export class Step2FeedbackComponent {
  // --------------- INPUTS AND OUTPUTS ------------------
  public readonly updateForm = output<Partial<SurveyResponse>>();

  // --------------- LOCAL UI STATE ----------------------
  public readonly academicSupport = signal<string>('');

  // --------------- COMPUTED DATA -----------------------

  // --------------- EVENT HANDLING ----------------------
  onInputChanged(): void {
    this.updateForm.emit({
      step2_academic_support: this.academicSupport(),
    });
  }

  // --------------- OTHER -------------------------------

  // --------------- LOAD AND CLEANUP --------------------
}
