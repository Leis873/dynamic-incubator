import { Component, ChangeDetectionStrategy, output, input, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DragDropModule, CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { Step3Animations } from './step3-ranking.animations';

/**
 * Dumb child component rendering the drag-and-drop ranking step.
 * Receives the creator-defined topics list and renders a sortable list
 * where respondents rank items by priority.
 */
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

  /** Dynamic topics defined by the survey creator, used as ranking items */
  public readonly topics = input<string[]>([]);

  /** Emits the current ranking order to the parent wrapper */
  public readonly updateForm = output<Record<string, string[]>>();

  // --------------- LOCAL UI STATE ----------------------

  /** Local mutable copy of topics for drag-and-drop reordering */
  public readonly rankings = signal<string[]>([]);

  // --------------- COMPUTED DATA -----------------------

  // --------------- EVENT HANDLING ----------------------

  /** Optional initial data to restore previous step state */
  public readonly initialData = input<Partial<{ step3_ranking: string[] }>>();

  /** Initializes rankings from initial data or topics input on first load */
  constructor() {
    effect(() => {
      const stored = this.initialData();
      if (stored && stored.step3_ranking && stored.step3_ranking.length > 0) {
        if (this.rankings().length === 0) {
           this.rankings.set([...stored.step3_ranking]);
        }
      } else if (this.rankings().length === 0 && this.topics().length > 0) {
        this.rankings.set([...this.topics()]);
      }
    }, { allowSignalWrites: true });
  }

  /** Handles CDK drag-drop events to reorder the ranking list */
  drop(event: CdkDragDrop<string[]>): void {
    const currentArray = [...this.rankings()];
    moveItemInArray(currentArray, event.previousIndex, event.currentIndex);
    this.rankings.set(currentArray);
    this.updateForm.emit({ step3_ranking: currentArray });
  }

  // --------------- OTHER -------------------------------

  // --------------- LOAD AND CLEANUP --------------------
}
