import { Component, ChangeDetectionStrategy, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DragDropModule, CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { Step3Animations } from './step3-ranking.animations';
import { SurveyResponse } from '../../../../core/store/survey/survey.model';

@Component({
  selector: 'app-step3-ranking',
  standalone: true,
  imports: [CommonModule, DragDropModule],
  templateUrl: './step3-ranking.component.html',
  styleUrl: './step3-ranking.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [Step3Animations],
})
export class Step3RankingComponent {
  // --------------- INPUTS AND OUTPUTS ------------------
  public readonly updateForm = output<Partial<SurveyResponse>>();

  // --------------- LOCAL UI STATE ----------------------
  public readonly rankings = signal<string[]>([
    'Enhanced Academic Support',
    'Curriculum Flexibility',
    'Industry Engagement and Practical Learning',
    'Scheduling Flexibility',
    'Student Feedback Mechanism',
    'Resource Promotion and Awareness',
    'Career Preparation and Networking',
    'Alleviating the Housing Crisis',
  ]);

  // --------------- COMPUTED DATA -----------------------

  // --------------- EVENT HANDLING ----------------------
  drop(event: CdkDragDrop<string[]>): void {
    const currentArray = [...this.rankings()];
    moveItemInArray(currentArray, event.previousIndex, event.currentIndex);
    this.rankings.set(currentArray);

    this.updateForm.emit({
      step3_ranking: currentArray,
    });
  }

  // --------------- OTHER -------------------------------

  // --------------- LOAD AND CLEANUP --------------------
}
