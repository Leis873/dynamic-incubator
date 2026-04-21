import { trigger, transition, style, animate } from '@angular/animations';

export const StepSuccessAnimations = [
  trigger('bounceIn', [
    transition(':enter', [
      style({ opacity: 0, transform: 'scale(0.8)' }),
      animate('400ms 150ms cubic-bezier(0.175, 0.885, 0.32, 1.275)', style({ opacity: 1, transform: 'scale(1)' })),
    ]),
  ]),
];
