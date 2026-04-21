import { trigger, transition, style, animate } from '@angular/animations';

export const SurveyWrapperAnimations = [
  trigger('stepTransition', [
    transition('* => *', [
      style({ opacity: 0, transform: 'translateY(10px)' }),
      animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
    ]),
  ]),
];
