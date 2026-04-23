import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { SurveyMetadata } from '../../../../core/store/surveys-collection/surveys-collection.model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-survey-card',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './survey-card.component.html',
  styleUrls: ['./survey-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SurveyCardComponent {
  metadata = input.required<SurveyMetadata>();
  surveySelected = output<string>();
  editSelected = output<string>();
  deleteSelected = output<string>();
  
  onTake() {
    this.surveySelected.emit(this.metadata().id);
  }
  
  onEdit() {
    this.editSelected.emit(this.metadata().id);
  }
  
  onDelete() {
    this.deleteSelected.emit(this.metadata().id);
  }
}
