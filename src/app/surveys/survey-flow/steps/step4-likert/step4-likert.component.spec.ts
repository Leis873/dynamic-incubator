import { render, screen } from '@testing-library/angular';
import { Step4LikertComponent } from './step4-likert.component';

describe('Step4LikertComponent', () => {
  it('renders matrix rows', async () => {
    await render(Step4LikertComponent);
    expect(screen.getByText('Enhancement of Academic Support Services')).toBeTruthy();
  });
});
