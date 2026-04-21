import { render, screen } from '@testing-library/angular';
import { Step3RankingComponent } from './step3-ranking.component';

describe('Step3RankingComponent', () => {
  it('renders ranking items', async () => {
    await render(Step3RankingComponent);
    expect(screen.getByText('Enhanced Academic Support')).toBeTruthy();
  });
});
