import { render, screen } from '@testing-library/angular';
import { Step1FormComponent } from './step1-form.component';

describe('Step1FormComponent', () => {
  it('renders form elements', async () => {
    await render(Step1FormComponent);
    expect(screen.getByLabelText('First Name')).toBeTruthy();
    expect(screen.getByLabelText('Last Name')).toBeTruthy();
    expect(screen.getByLabelText('Student Email')).toBeTruthy();
  });
});
