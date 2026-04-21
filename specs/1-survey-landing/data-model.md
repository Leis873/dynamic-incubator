# Data Model: 5-Step Survey

## Entities

### `SurveyResponse`
Represents the accumulated responses the user provides across all 5 steps.
- `step1_profile`: `{ first_name: string, last_name: string, email: string }`
- `step1_feedback`: `string`
- `step2_academic_support`: `string`
- `step3_ranking`: `string[]` (Ordered list of 8 ranked priorities)
- `step4_likert`: `{ academic_support: number, major_flexibility: number, industry_integration: number }` (1-5 scale)
- `step5_review_comments`: `{ rank_discrepancy: string, likert_discrepancy: string, rank_agreement: string }`

### `SurveyProgressSession`
Internal state representing UI navigation.
- `current_step`: `number` (1 to 5)
- `is_submitting`: `boolean`
- `is_completed`: `boolean` (To show the final success screen)

### `AggregatedMocks` (Read-only Step 5 references)
- `average_rankings`: `Record<string, number>`
- `average_likerts`: `Record<string, number[]>` (Distribution percentages)

## State Store
### `SurveyStore` (`src/app/core/store/survey/survey.store.ts`)
- Manages merging localized step forms into a unified `SurveyResponse` entity before advancing to the next step.
- Persists progress session data locally.
