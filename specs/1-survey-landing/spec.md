# Feature Specification: Student Survey Initial Page

**Feature Branch**: `feat/1-survey-landing`  
**Created**: 2026-04-16  
**Status**: Draft  
**Input**: User description: "Add a landing page which is also the start of a student feedback survey." (Clarification: This is actually the initial page and not a general landing page)
**Resolves #1**

## Clarifications
### Session 2026-04-21
- Q: How should we supply the 'Others said' comparison data for Step 5? → A: Hardcode mocked aggregated statistical data directly in the frontend component/service.
- Q: Should this feature implement all 5 survey steps, or just the wrapper with placeholders for steps 2-5? → A: Build everything now (all 5 steps and final success screen).
- Q: Is this feature considered a general application "landing page", or specifically the start of the survey? → A: This is actually the initial page of the survey and not the landing page.

### Session 2026-04-16
- Q: Since the navigation bar shows an authenticated user, should the Name and Email fields be pre-filled from the user's profile? → A: Yes, pre-fill Name and Email from profile but allow editing.
- Q: When the user clicks "Next >", should the form data only be saved to local state, or submitted immediately to an API? → A: Save data to local state only (perform the final backend submission at step 5).
- Q: The UI intro text says "Your responses will be shared anonymously," yet the form captures Name/Email. How should this privacy contradiction be handled? → A: Keep the Name/Email fields; ensure the system only obfuscates/hides identity on reporting dashboards.

## Assumptions

- The feature encompasses the entire 5-step survey flow (Form, Textarea, Ranking, Likert, Commenting on metrics) and a final completion screen.
- The "Surveys" and "Log out" navigation links are either existing features to integrate with, or stubbed for this feature. Building the entire surveys dashboard is out of scope.
- Name and Email fields in step 1 are mandatory to proceed to step 2.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Take the Student Success Survey (Priority: P1)

A student visits the application to provide feedback on how the university can better support their growth and experience. They fill out their basic contact information and their feedback.

**Why this priority**: Gathering student feedback securely and accurately through this initial form is the primary core purpose of the feature.

**Independent Test**: Can be fully tested by opening the application, verifying the presence of the survey fields, filling them out, and completing the submission process for this step.

**Acceptance Scenarios**:

1. **Given** a student is on the initial survey page, **When** they view the page, **Then** they see the "UCSC Student Success Survey" title, an introductory message, and fields for Name, Email, and their feedback.
2. **Given** a student is filling out the survey, **When** they provide their step 1 data and click "Next >", **Then** the local state is updated and the user is transitioned to step 2.
3. **Given** a student navigates through steps 2-5 (free text, ranking, likert scale, review), **When** they complete the survey, **Then** they are presented with a final 'Thanks for your response' success screen.

---

### User Story 2 - Navigation Header Links (Priority: P2)

A user interacts with the top navigation bar to access different parts of the application.

**Why this priority**: It provides essential contextual navigation allowing users to perform lateral actions like viewing their internal surveys dashboard or logging out.

**Independent Test**: Can be independently tested by clicking the "Surveys" link or the "Log out" button in the header and verifying the user is redirected to the corresponding sections.

**Acceptance Scenarios**:

1. **Given** a user is on the initial survey page, **When** they click "Surveys" in the navigation bar, **Then** they are taken to the surveys dashboard.
2. **Given** a user is authenticated, **When** they click "Log out", **Then** their session is ended and they are returned to the public login screen.

---

### Edge Cases

- What happens when a user attempts to proceed without filling in the Name or Email fields? (Validation errors should be displayed contextually beneath the inputs)
- What happens when a user attempts to submit extraordinarily long text in the feedback field? (The system should enforce a character limit and present a counter, or handle large payloads securely)
- How does the UI respond on very narrow mobile screens? (The large survey card should adjust its padding and flow gracefully, preventing horizontal scrolling)

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display a centered main content card with the title "UCSC Student Success Survey".
- **FR-002**: System MUST render an introductory message regarding survey purpose and a privacy note.
- **FR-003**: System MUST capture the user's first and last name and email (Step 1).
- **FR-004**: System MUST capture open-ended text feedback via a multi-line textarea input (Steps 1 & 2).
- **FR-005**: System MUST allow ranking 8 specific areas via drag-and-drop or numbered inputs (Step 3).
- **FR-006**: System MUST supply a Likert scale matrix for 3 distinct experiential questions (Step 4).
- **FR-007**: System MUST provide a final comparative review step capturing typed comments regarding metric divergences (Step 5).
- **FR-008**: System MUST provide a top navigation bar containing a brand logo on the left, and a "Surveys" link alongside a user profile/logout section on the right.
- **FR-009**: System MUST display a visual progress indicator depicting 5 total steps, advancing as the user navigates.
- **FR-010**: System MUST allow users to navigate Next and Previous. State must be preserved locally across transitions.
- **FR-011**: System MUST display a final visual "Thanks for your response!" success screen.

### Key Entities *(include if feature involves data)*

- **Survey Response**: Represents a single student's submitted feedback. Contains `name`, `email`, and `growth_support_feedback` attributes.
- **User Session**: Contains user authentication state ensuring "Log out" visibility.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can understand the layout and complete the first page of the survey in under 2 minutes.
- **SC-002**: Less than 10% of users fail form validation when attempting to proceed to the next step.
- **SC-003**: 100% of data provided in step 1 is preserved and successfully captured into the local frontend state/store before transitioning to step 2, without requiring any synchronous backend API calls.
- **SC-004**: The initial survey page renders interactively on client browsers within 1.5 seconds.
