import { Component, ChangeDetectionStrategy, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StepSuccessAnimations } from './step-success.animations';

@Component({
  selector: 'app-step-success',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './step-success.component.html',
  styleUrl: './step-success.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [StepSuccessAnimations],
})
export class StepSuccessComponent {
  // --------------- INPUTS AND OUTPUTS ------------------
  public readonly returnHome = output<void>();

  // --------------- LOCAL UI STATE ----------------------

  // --------------- COMPUTED DATA -----------------------

  // --------------- EVENT HANDLING ----------------------

  // --------------- OTHER -------------------------------

  // --------------- LOAD AND CLEANUP --------------------
}
