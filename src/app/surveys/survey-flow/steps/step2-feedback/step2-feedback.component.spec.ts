import { render, screen } from '@testing-library/angular';
import { Step2FeedbackComponent } from './step2-feedback.component';

describe('Step2FeedbackComponent', () => {
  it('renders textarea', async () => {
    await render(Step2FeedbackComponent);
    expect(screen.getByLabelText('Your Feedback')).toBeTruthy();
  });
});
