import { trigger, transition, style, animate } from '@angular/animations';

export const Step5Animations = [
  trigger('fadeIn', [
    transition(':enter', [
      style({ opacity: 0, transform: 'translateY(5px)' }),
      animate('300ms 100ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
    ]),
  ]),
];
