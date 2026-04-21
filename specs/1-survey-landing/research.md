# Phase 0 Research Findings: Complete 5-Step Survey

## Survey Stepper Framework
- **Decision**: Build a custom survey wrapper component managing an array of internal forms using `@ngrx/signals` component or global store rather than `mat-stepper`.
- **Rationale**: The specific interactive dot navigation UI and requirement for fully customized dynamic step transitions (like step 5 data comparisons) favor a custom structural wrapper over battling the strict rigid layout of the native Material Stepper.
- **Alternatives considered**: `@angular/material` Stepper. Rejected because standard Material steppers dictate specific layout constraints that don't match the custom 'dots' header UI pictured.

## Drag and Drop Ranking (Step 3)
- **Decision**: Use `@angular/cdk/drag-drop` package to implement the interactive ranking list.
- **Rationale**: The CDK is already installed in our project dependencies (`package.json`) and provides an incredibly robust, accessible framework for drag-and-drop lists without heavy external dependencies.

## Data Persistence & Aggregation (Step 5 Mock)
- **Decision**: Use a mock injectable service `SurveyAnalyticsMockService` to supply the 'Others said' comparative statistical data used in Step 5.
- **Rationale**: As validated in the clarify phase, this unblocks UI development without requiring a backend contract.

## State Management
- **Decision**: `SurveyStore` (via `@ngrx/signals`) scaled to support generic payload updates per step, preserving values between next/prev navigations.
