# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.agent/templates/plan-template.md` for the execution workflow.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

**Language/Version**: Angular 18 (TypeScript)
**Primary Dependencies**: `@angular/material`, `@ngrx/signals`, `@angular/cdk/drag-drop`
**Storage**: Frontend local state (NgRx SignalStore `SurveyStore`)
**Testing**: Jest
**Target Platform**: Responsive Web Application
**Performance Goals**: Interactive < 1.5s; Fluid CSS rendering on step switches
**Constraints**: Deeply customized non-standard Material layout
**Scale/Scope**: 5 fully interactive survey data steps and 1 success visual screen

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **Precise ng generate Structure**: Components for each of the 5 steps and the core wrapper will be housed modularly under `src/app/surveys/survey-flow/`.
- [x] **Effect-Free & Low Latency**: `@ngrx/signals` manages state. Mock service directly returns arrays. No latency.
- [x] **Modularization via Smart/Dumb Pattern**: The main wrapper is Smart, holding `SurveyStore`. Individual steps (1-5) are all Dumb children emitting outputs back up.
- [x] **Clarity Over Cleverness**: We use standard Angular `@Input/@Output` and declarative CDK drag-drop instead of dense dynamic component loaders.
- [x] **Purposeful Documentation Comments**: Will ensure explicit JSDoc on Likert structures and ranking stores.

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
```text
src/app/
├── core/
│   └── store/
│       └── survey/
│           ├── survey.store.ts
│           └── survey.model.ts
└── surveys/
    └── survey-flow/
        ├── survey-wrapper.component.ts (Smart component)
        ├── survey-wrapper.component.html
        ├── survey-wrapper.component.scss
        ├── steps/
        │   ├── step1-form/ (Dumb)
        │   ├── step2-feedback/ (Dumb)
        │   ├── step3-ranking/ (Dumb)
        │   ├── step4-likert/ (Dumb)
        │   ├── step5-review/ (Dumb)
        │   └── step-success/ (Dumb)
        └── shared-components/
            └── survey-progress-dots/
```

**Structure Decision**: Selected a modular component architecture. The feature resides in `src/app/surveys/survey-flow/` using the Smart wrapper component to orchestrate the internal 5 step dumb components. State and API models are lifted to global stores in `src/app/core/store/survey/`.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
