import { render, screen } from '@testing-library/angular';
import { SurveyWrapperComponent } from './survey-wrapper.component';
import { SurveyStore } from '../../core/store/survey/survey.store';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

describe('SurveyWrapperComponent', () => {
  it('renders progress dots and basic layout', async () => {
    await render(SurveyWrapperComponent, {
      providers: [
        SurveyStore,
        {
          provide: ActivatedRoute,
          useValue: { params: of({}) },
        },
      ],
    });

    expect(screen.getByText('Dynamic Surveys')).toBeTruthy();
    expect(screen.getByText('Log out')).toBeTruthy();
    expect(screen.getByText('Next >')).toBeTruthy();
  });
});
