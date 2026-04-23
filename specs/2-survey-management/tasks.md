# Tasks: Survey Selection and Creation

**Input**: Design documents from `/specs/2-survey-management/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Scaffold empty Angular directories for `src/app/core/store/surveys-collection/` and UI component directories across `src/app/surveys/management/`
- [x] T002 Update routing in `src/app/app.routes.ts` connecting `/surveys` to the new Dashboard wrapper, `/surveys/create` and `/surveys/edit/:id` to the Creator wrapper, and `/surveys/take/:id` to the Survey Wrapper. All routes protected by `AuthGuard`.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T003 [P] Define `SurveyMetadata` and `SurveyDefinition` (strict template: `q3Prompt`, `q4Prompt`, `topics[]`) interfaces in `src/app/core/store/surveys-collection/surveys-collection.model.ts`
- [x] T004 Implement standalone `SurveysCollectionStore` signal store with Firebase Firestore live sync and Auth state tracking in `src/app/core/store/surveys-collection/surveys-collection.store.ts`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Survey Dashboard and Selection (Priority: P1) 🎯 MVP

**Goal**: Users visit a centralized survey dashboard where they can see a list of available surveys to take.

- [x] T005 [US1] Create the core Dashboard Shell (Smart parent) in `src/app/surveys/management/dashboard/dashboard.component.ts` mapping to `SurveysCollectionStore`
- [x] T006 [P] [US1] Build Dumb `SurveyCardComponent` handling display metadata in `src/app/surveys/management/dashboard/survey-card/survey-card.component.ts`
- [x] T007 [US1] Integrate `SurveyCardComponent` in `dashboard.component.html` list, passing `@Input` metadata and capturing `@Output` navigation clicks

**Checkpoint**: User Story 1 fully functional

---

## Phase 4: User Story 2 - Survey Creation (Priority: P2)

**Goal**: Users can build a new custom survey using the strict template format (Name, Email, custom Q3, custom Q4, dynamic Topics for Likert & Ranking).

- [x] T008 [US2] Create parent `CreatorComponent` with title, description, q3Prompt, q4Prompt, and dynamic topics[] manager in `src/app/surveys/management/creator/creator.component.ts`
- [x] T009 [US2] Bind submission actions back to `SurveysCollectionStore.addSurvey(SurveyDefinition)` with authenticated `creatorId`. Invalid states save as "Draft".

**Checkpoint**: User Stories 1 AND 2 work independently

---

## Phase 5: User Story 3 - Survey Management (Priority: P2)

**Goal**: Creators can modify or delete surveys they own.

- [x] T010 [US3] Implement edit routing parameter (`/surveys/edit/:id`) mapping to `CreatorComponent` to initialize the builder with existing data
- [x] T011 [P] [US3] Extend `SurveysCollectionStore` with `updateSurvey()` and `deleteSurvey()` mutations
- [x] T012 [US3] Wire a "Delete" button interaction loop inside the Dashboard view

**Checkpoint**: All 3 User Stories work together

---

## Phase 6: Survey Taking Flow (Priority: P1)

**Goal**: The 5-step template survey runner dynamically renders based on `SurveyDefinition`.

- [x] T013 [US1] Implement `SurveyWrapperComponent` as Smart parent orchestrating 5 steps with `@switch` routing in `src/app/surveys/survey-flow/survey-wrapper.component.ts`
- [x] T014 [P] Refactor `Step1FormComponent` to accept `[q3Prompt]` input and render locked Q1 (Name), Q2 (Email), and customizable Q3
- [x] T015 [P] Refactor `Step2FeedbackComponent` to accept `[q4Prompt]` input and render customizable Q4
- [x] T016 [P] Refactor `Step4LikertComponent` to accept `[topics]` input and dynamically loop over topics for 5-point scale
- [x] T017 [P] Refactor `Step3RankingComponent` to accept `[topics]` input and render a CDK drag-and-drop sortable list
- [x] T018 Refactor `Step5ReviewComponent` to accept `[topics]` and `[topRankedTopic]` inputs for reflection prompts
- [x] T019 Wire `submitSurvey()` to write response payloads to `responses/` Firestore collection with respondent UID

**Checkpoint**: Complete survey-taking flow functional

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T020 [P] Add Angular skill comment headers and JSDoc to all step components
- [x] T021 [P] Fix broken `@import` in step2 and step5 SCSS files (replaced with standalone styles)
- [x] T022 Add `.question-number` circle styles to step1/step2 SCSS matching screenshot layout
- [x] T023 Add `<app-navbar>` to `SurveyWrapperComponent` matching screenshot header
- [x] T024 Add green pill button styles, progress dots, card shadow, spinner, and success state styling
- [x] T025 Ensure responsive CSS behavior scaling dashboard cards cleanly on mobile views

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
- **Survey Taking (Phase 6)**: Depends on Phase 2 model definitions
- **Polish (Final Phase)**: Depends on all desired user stories being complete

## Implementation Strategy

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1 (MVP Flow)
4. Complete Phase 4: User Story 2 (Creator Flow)
5. Complete Phase 5: User Story 3 (Management Flow)
6. Complete Phase 6: Survey Taking Flow
7. Deliver Polish increments
