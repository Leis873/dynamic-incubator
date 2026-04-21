import { render, screen } from '@testing-library/angular';
import { Step5ReviewComponent } from './step5-review.component';

describe('Step5ReviewComponent', () => {
  it('renders review screen', async () => {
    await render(Step5ReviewComponent, {
      componentInputs: {
        response: { step3_ranking: ['Enhanced Academic Support'] },
        mockData: null,
      },
    });
    expect(screen.getByText('Priority Discordance')).toBeTruthy();
  });
});
