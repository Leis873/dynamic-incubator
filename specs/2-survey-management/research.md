# Phase 0: Research - Survey Management

## Decision 1: Storing Dynamic Survey Definitions
**Decision**: Use an extensible `QuestionDefinition` interface array stored within the NgRx SignalStore.
**Rationale**: Angular's `@ngrx/signals` excels at deeply nested signals as long as updates are immutable. Since we are doing a local frontend store without backend persistence yet, a raw JSON-like array for defining "text", "checkbox", "scale" types is highly performant.
**Alternatives considered**: Dynamic Component Loaders with embedded state (rejected due to Constitution "Clarity over Cleverness"). We will just use `ngSwitch` / `@switch` inside the dumb interface layer.

## Decision 2: Managing Survey Visibility
**Decision**: Implementing a simple `isPublic` boolean property on the SurveyMetadata model.
**Rationale**: Easiest way to filter the Dashboard view list before rendering, ensuring private surveys are only accessible if the user possesses the exact ID routing URL.
**Alternatives considered**: Complex RBAC (Role-Based Access Control) matrix (rejected as overly complex for current MVP scope).
