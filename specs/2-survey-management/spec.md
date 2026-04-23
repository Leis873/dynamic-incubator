# Feature Specification: Survey Selection and Creation

**Feature Branch**: `feat/2-survey-management`  
**Created**: 2026-04-21  
**Status**: Draft  
**Input**: User description: "feature where you can see multiple different surveys and you can choose any one of them as well as a way to create a survey for yourself"

## Clarifications
### Session 2026-04-21
- Q: Survey Validation UX Strategy → A: Allow saving in an unfinished state, but mark it as a "Draft" that cannot be published.
- Q: Deleted or Deactivated Survey Access → A: Immediately redirect back to the `/surveys` dashboard and show a temporary error toast.
- Q: Post-Creation Modification Scope → A: Creators can re-enter the builder flow to edit questions, and can delete the survey at any time.
- Q: Authentication Strategy → A: Require full authentication (e.g., Firebase Authentication) to establish permanent creator accounts before saving data to Firestore.
- Q: Survey Respondent Authentication → A: Both Creators and Takers must be logged in. Only authenticated users can participate, ensuring one submission per user UID.
- Q: Scope of Customization → A: The survey relies on a strict template format. Creators can only edit the text prompt of custom Questions 3 and 4; the input types remain locked.
- Q: Likert and Ranking Categories → A: The creator defines a dynamic list of topics/items during survey creation, which automatically populate the locked Likert (Q5) and Ranking (Q6) structure.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Survey Dashboard and Selection (Priority: P1)

Users visit a centralized survey dashboard where they can see a list of available surveys to take. They can browse through the options and select any survey to begin participating and providing their feedback.

**Why this priority**: Users must be able to discover and take surveys; this is the core engagement loop for the platform.

**Independent Test**: Can be fully tested by navigating to the survey dashboard, observing multiple survey titles, and successfully clicking one to initiate the survey flow.

**Acceptance Scenarios**:

1. **Given** the user is on the survey dashboard, **When** the page loads, **Then** they should see a list of available surveys.
2. **Given** the user is viewing the survey list, **When** they click on a specific survey, **Then** they are redirected to take that particular survey.

---

### User Story 2 - Survey Creation (Priority: P2)

Users can build a new custom survey from scratch based on a strict template. Every survey mandates Name and Email as the first two questions. The creator is allowed to define the survey title, description, and the specific text prompts for Question 3 (Short Text) and Question 4 (Long Text). Finally, the creator must provide a list of dynamic Topics/Categories which will automatically populate the matrix for Question 5 (Likert Scale) and Question 6 (Ranking). Once created, the survey becomes available.

**Why this priority**: Empowers users to gather targeted feedback within a standardized analytical structure.

**Independent Test**: Can be independently tested by clicking the "Create Survey" button, filling in the survey configuration form, submitting it, and seeing the new survey appear in the dashboard.

**Acceptance Scenarios**:

1. **Given** the user is on the dashboard, **When** they click "Create Survey", **Then** they are presented with a survey configuration interface.
2. **Given** the user is creating a survey, **When** they submit valid survey details, **Then** the new survey is saved and appears in the survey list.

### User Story 3 - Survey Management (Priority: P2)

Creators can return to the dashboard to fully modify or delete surveys they own. Editing a survey reopens the builder interface loaded with existing questions, allowing modifications to questions or visibility settings.

**Why this priority**: Crucial for letting users fix mistakes or retire old surveys, though slightly lower priority than the initial Dashboard exploration and Survey Creation flows.

**Independent Test**: Can be independently tested by clicking "Edit" on a creator-owned survey to ensure it loads into the builder, then verifying edits save correctly, or clicking "Delete" to confirm it removes the survey from the store entirely.

**Acceptance Scenarios**:

1. **Given** the user views their own survey on the dashboard, **When** they click "Edit", **Then** the survey data loads directly into the Creator mode interfaces.
2. **Given** the user views their own survey on the dashboard, **When** they click "Delete", **Then** the survey is permanently removed from the collection and view.

---

### Edge Cases

- **Validation Failure / Incomplete Surveys**: If a user saves a survey with an invalid/empty title or no questions, it is saved with a "Draft" status. Draft surveys are hidden from the dashboard and cannot be taken until fully valid and explicitly published.
- **Deleted / Unavailable Surveys**: If a user attempts to access a survey via a direct link that has been deleted or deactivated by the creator, the system immediately redirects them back to the `/surveys` dashboard and displays an error toast indicating the survey is no longer available.

## Requirements *(mandatory)*

### Architecture & Design Rules
- Must strictly use Smart Parent / Dumb Child component design.
- Must not use state effects; services should handle logic clearly and without latency.
- Code must prioritize clear, explicit syntax with purposeful documentation over "clever" shortcuts.

### Functional Requirements

- **FR-001**: System MUST display a list or grid of available surveys.
- **FR-002**: System MUST allow users to navigate to the survey-taking flow for any selected survey.
- **FR-003**: System MUST provide an interface for users to create a new survey.
- **FR-004**: System MUST validate that created surveys have at least a title and one valid question before publishing.
- **FR-005**: System MUST enforce that only authenticated users can create surveys, associating their backend UID with the survey's `creatorId`.
- **FR-006**: System MUST allow authenticated survey creators to edit the details and questions of their existing surveys via Firestore Security Rules.
- **FR-007**: System MUST allow authenticated survey creators to delete their surveys.
- **FR-008**: System MUST enforce that only authenticated users can take surveys, tying their responses directly to their backend UID.

### Key Entities

- **SurveyMetadata**: Represents the high-level information of a survey (Title, Creator, Creation Date, Visibility).
- **SurveyDefinition**: Represents the custom structure/questions of the survey defined during creation.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can successfully browse and select a survey to take within 2 clicks from the dashboard.
- **SC-002**: Users can create and publish a basic survey in under 3 minutes.
- **SC-003**: Survey list renders immediately (under 1 second) upon navigating to the dashboard, with no visible UI latency.
