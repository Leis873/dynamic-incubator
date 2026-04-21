import { signalStore, withState, withMethods, patchState } from '@ngrx/signals';
import { SurveyResponse, SurveyProgressSession } from './survey.model';

export interface SurveyState {
  response: SurveyResponse;
  session: SurveyProgressSession;
}

const initialState: SurveyState = {
  response: {
    step1_profile: null,
    step1_feedback: null,
    step2_academic_support: null,
    step3_ranking: null,
    step4_likert: null,
    step5_review_comments: null,
  },
  session: {
    current_step: 1,
    is_submitting: false,
    is_completed: false,
  },
};

export const SurveyStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store) => ({
    nextStep(): void {
      patchState(store, (state) => ({
        session: { ...state.session, current_step: state.session.current_step + 1 },
      }));
    },
    previousStep(): void {
      patchState(store, (state) => ({
        session: { ...state.session, current_step: Math.max(1, state.session.current_step - 1) },
      }));
    },
    completeSurvey(): void {
      patchState(store, (state) => ({
        session: { ...state.session, is_completed: true },
      }));
    },
    updateResponse(partialResponse: Partial<SurveyResponse>): void {
      patchState(store, (state) => ({
        response: { ...state.response, ...partialResponse },
      }));
    },
    reset(): void {
      patchState(store, initialState);
    },
  })),
);
