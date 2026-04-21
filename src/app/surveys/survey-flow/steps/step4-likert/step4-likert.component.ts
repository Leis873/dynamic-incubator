import { Component, ChangeDetectionStrategy, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Step4Animations } from './step4-likert.animations';
import { SurveyResponse } from '../../../../core/store/survey/survey.model';

@Component({
  selector: 'app-step4-likert',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './step4-likert.component.html',
  styleUrl: './step4-likert.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [Step4Animations],
})
export class Step4LikertComponent {
  // --------------- INPUTS AND OUTPUTS ------------------
  public readonly updateForm = output<Partial<SurveyResponse>>();

  // --------------- LOCAL UI STATE ----------------------
  public readonly academicSupport = signal<number>(0);
  public readonly majorFlexibility = signal<number>(0);
  public readonly industryIntegration = signal<number>(0);

  // --------------- COMPUTED DATA -----------------------
  public readonly options = [
    { value: 1, label: 'Strongly Disagree' },
    { value: 2, label: 'Somewhat Disagree' },
    { value: 3, label: 'Neutral' },
    { value: 4, label: 'Somewhat Agree' },
    { value: 5, label: 'Strongly Agree' },
  ];

  // --------------- EVENT HANDLING ----------------------
  onInputChanged(): void {
    if (this.academicSupport() && this.majorFlexibility() && this.industryIntegration()) {
      this.updateForm.emit({
        step4_likert: {
          academic_support: this.academicSupport(),
          major_flexibility: this.majorFlexibility(),
          industry_integration: this.industryIntegration(),
        },
      });
    }
  }

  // --------------- OTHER -------------------------------

  // --------------- LOAD AND CLEANUP --------------------
}
