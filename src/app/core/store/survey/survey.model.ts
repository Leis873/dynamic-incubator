export interface SurveyProfile {
  first_name: string;
  last_name: string;
  email: string;
}

export interface SurveyLikert {
  academic_support: number;
  major_flexibility: number;
  industry_integration: number;
}

export interface SurveyReviewComments {
  rank_discrepancy: string;
  likert_discrepancy: string;
  rank_agreement: string;
}

export interface SurveyResponse {
  step1_profile: SurveyProfile | null;
  step1_feedback: string | null;
  step2_academic_support: string | null;
  step3_ranking: string[] | null;
  step4_likert: SurveyLikert | null;
  step5_review_comments: SurveyReviewComments | null;
}

export interface SurveyProgressSession {
  current_step: number; // 1 through 5
  is_submitting: boolean;
  is_completed: boolean; // true when final success screen should be shown
}

export interface AggregatedMocks {
  average_rankings: Record<string, number>;
  average_likerts: Record<string, number[]>; // Array of percentages [Strongly Disagree ... Strongly Agree]
}
