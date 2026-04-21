import { render, screen } from '@testing-library/angular';
import { StepSuccessComponent } from './step-success.component';

describe('StepSuccessComponent', () => {
  it('renders success text', async () => {
    await render(StepSuccessComponent);
    expect(screen.getByText('Thanks for your response!')).toBeTruthy();
  });
});
