# Tasks: 1-survey-landing

**Input**: Design documents from `/specs/1-survey-landing/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Scaffold empty Angular directories for data stores in `src/app/core/store/survey/` and standard component directories across `src/app/surveys/survey-flow/steps/` for steps 1-5 and wrapper components

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T002 Setup routing in `src/app/app.routes.ts` connecting `/surveys` to `SurveyWrapperComponent`
- [x] T003 [P] Define detailed `SurveyResponse` and `AggregatedMocks` interfaces in `src/app/core/store/survey/survey.model.ts`
- [x] T004 Implement `SurveyStore` signal store logic in `src/app/core/store/survey/survey.store.ts` handling step transitions and data aggregation
- [x] T005 [P] Create mock static injectable `SurveyAnalyticsMockService` yielding step 5 comparative statistics in `src/app/core/store/survey/analytics.mock.service.ts`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Take the Student Success Survey (Priority: P1) 🎯 MVP

**Goal**: A student visits the application to provide feedback across 5 interactive steps (including basic info, drag-drop rankings, likert feedback, and data review), culminating in a final success screen natively in the frontend.

**Independent Test**: Can be fully tested by opening the application, filling out step 1 through 5 seamlessly navigating via "Next" buttons, observing state being populated, and reaching the final screen.

### Implementation for User Story 1

- [x] T006 [P] [US1] Create the core Stepper Shell (Smart parent) handling progress dots UI and wrapper routing logic in `src/app/surveys/survey-flow/survey-wrapper.component.ts` (and `.html`, `.scss`)
- [x] T007 [P] [US1] Build Step 1 Form (Dumb component) capturing basic contact info and intro feedback in `src/app/surveys/survey-flow/steps/step1-form/step1-form.component.ts`
- [x] T008 [P] [US1] Build Step 2 textarea (Dumb component) gathering academic feedback in `src/app/surveys/survey-flow/steps/step2-feedback/step2-feedback.component.ts`
- [x] T009 [P] [US1] Implement Step 3 interactive ranking using `@angular/cdk/drag-drop` in `src/app/surveys/survey-flow/steps/step3-ranking/step3-ranking.component.ts`
- [x] T010 [P] [US1] Implement Step 4 Likert scale matrix arrays in `src/app/surveys/survey-flow/steps/step4-likert/step4-likert.component.ts`
- [x] T011 [P] [US1] Construct Step 5 final Review comparing user metrics to mocked averages in `src/app/surveys/survey-flow/steps/step5-review/step5-review.component.ts`
- [x] T012 [P] [US1] Create the final "Thanks for your response!" visual screen in `src/app/surveys/survey-flow/steps/step-success/step-success.component.ts`
- [x] T013 [US1] Wire `@Input` and `@Output` hooks integrating all 5 dumb child steps heavily into the global `SurveyStore` from the `survey-wrapper` orchestrator

**Checkpoint**: At this point, User Story 1 should be fully functional spanning the entire multi-step interactive wizard

---

## Phase 4: User Story 2 - Navigation Header Links (Priority: P2)

**Goal**: A user interacts with the top navigation bar to access different parts of the application.

**Independent Test**: Can be independently tested by clicking the "Surveys" link or the "Log out" button in the header and verifying the user is redirected to the corresponding sections.

### Implementation for User Story 2

- [x] T014 [P] [US2] Update parent wrapper template rendering a fixed top navigation banner with authenticated profile access in `src/app/surveys/survey-flow/survey-wrapper.component.html`
- [x] T015 [US2] Implement auth session handlers enabling direct log out from `src/app/surveys/survey-flow/survey-wrapper.component.ts`

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T016 [P] Ensure CSS micro-animations run fluidly during wrapper pagination transistions in `survey-wrapper.component.scss`
- [x] T017 Verify mobile responsive breaks across complex drag-and-drop rows and likert matrices.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2)
- **User Story 2 (P2)**: Can start after Foundational. May integrate aesthetically with US1 wrapper rendering.

### Within Each User Story

- Models before services
- Services / mock providers before endpoints/components
- Core implementation before integration wrapper wireup (T013 binds all screens)

### Parallel Opportunities

- Due to the Dumb component architecture, T007 through T012 can all be implemented **completely in parallel** by separate developers providing they map to the foundational `survey.model.ts` definitions.

---

## Parallel Example: User Story 1

```bash
# Launch model creation and form UI logic simultaneously across team members
Task: "Implement Step 3 interactive ranking using cdk/drag-drop"
Task: "Implement Step 4 Likert scale matrix arrays"
Task: "Create mock static injectable SurveyAnalyticsMockService"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1 (The full 5-Step Flow)
4. **STOP and VALIDATE**: Test User Story 1 independently through all steps
5. Deploy/demo if ready
