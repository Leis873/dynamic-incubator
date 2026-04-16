# Feature Specification: Student Survey Landing Page

**Feature Branch**: `feat/1-survey-landing`  
**Created**: 2026-04-16  
**Status**: Draft  
**Input**: User description: "Add a landing page which is also the start of a student feedback survey."
**Resolves #1**

## Assumptions

- Based on the progress indicator (5 dots, first is filled), clicking "Next >" takes the user to step 2 of 5 in the survey flow. Implementation of step 2 is out of scope for this specific issue, which focuses on the landing page layout and step 1.
- The "Surveys" and "Log out" navigation links are either existing features to integrate with, or stubbed for this feature. Building the entire surveys dashboard is out of scope.
- Name and Email fields are mandatory for submission.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Take the Student Success Survey (Priority: P1)

A student visits the application to provide feedback on how the university can better support their growth and experience. They fill out their basic contact information and their feedback.

**Why this priority**: Gathering student feedback securely and accurately through this initial form is the primary core purpose of the feature.

**Independent Test**: Can be fully tested by opening the application, verifying the presence of the survey fields, filling them out, and completing the submission process for this step.

**Acceptance Scenarios**:

1. **Given** a student is on the main landing page, **When** they view the page, **Then** they see the "UCSC Student Success Survey" title, an introductory message, and fields for Name, Email, and their feedback.
2. **Given** a student is filling out the survey, **When** they provide their Name, Email, and feedback and click "Next >", **Then** the local state is updated and the user is transitioned to the next step.

---

### User Story 2 - Navigation Header Links (Priority: P2)

A user interacts with the top navigation bar to access different parts of the application.

**Why this priority**: It provides essential contextual navigation allowing users to perform lateral actions like viewing their internal surveys dashboard or logging out.

**Independent Test**: Can be independently tested by clicking the "Surveys" link or the "Log out" button in the header and verifying the user is redirected to the corresponding sections.

**Acceptance Scenarios**:

1. **Given** a user is on the landing page, **When** they click "Surveys" in the navigation bar, **Then** they are taken to the surveys dashboard.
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
- **FR-003**: System MUST capture the user's first and last name in a single text input.
- **FR-004**: System MUST capture the user's email address in an email-validated text input.
- **FR-005**: System MUST capture open-ended text feedback via a multi-line textarea input.
- **FR-006**: System MUST provide a top navigation bar containing a brand logo on the left, and a "Surveys" link alongside a user profile/logout section on the right.
- **FR-007**: System MUST display a visual progress indicator depicting 5 total steps, with the current first step highlighted.
- **FR-008**: System MUST allow users to validate and proceed to the next step via a primary "Next >" action button located at the bottom right.

### Key Entities *(include if feature involves data)*

- **Survey Response**: Represents a single student's submitted feedback. Contains `name`, `email`, and `growth_support_feedback` attributes.
- **User Session**: Contains user authentication state ensuring "Log out" visibility.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can understand the layout and complete the first page of the survey in under 2 minutes.
- **SC-002**: Less than 10% of users fail form validation when attempting to proceed to the next step.
- **SC-003**: 100% of data provided in step 1 is preserved and successfully captured into the local state/store before transitioning to step 2.
- **SC-004**: The landing page renders interactively on client browsers within 1.5 seconds.
