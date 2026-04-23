# Implementation Plan: Survey Selection and Creation

**Branch**: `feat/2-survey-management` | **Date**: 2026-04-21 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/2-survey-management/spec.md`

## Summary

This feature introduces a centralized dashboard for users to browse and take existing surveys, and implements a comprehensive survey creation flow supporting text, multiple choice, checkboxes, and rating scales with toggleable visibility (public vs. private).

## Technical Context

**Language/Version**: Angular 18 (TypeScript)  
**Primary Dependencies**: `@angular/material`, `@ngrx/signals`, `@angular/cdk/drag-drop`
**Storage**: Frontend local state (NgRx SignalStore `SurveysCollectionStore`)  
**Testing**: Jest  
**Target Platform**: Responsive Web Application
**Project Type**: web-application
**Performance Goals**: Interactive < 1.5s; Fluid CSS rendering on step switches
**Constraints**: Deeply customized non-standard Material layout
**Scale/Scope**: Dashboard view, Creation Wizard flow with 4+ question types

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **Precise ng generate Structure**: The survey management features will reside under `src/app/surveys/management/` using standard ng generate scoping.
- [x] **Effect-Free & Low Latency**: Continuing to use `@ngrx/signals` natively bypassing heavy effect models.
- [x] **Modularization via Smart/Dumb Pattern**: The Creator flow will use a Smart wrapper `SurveyCreatorComponent` passing inputs to dumb question-builder cards.
- [x] **Clarity Over Cleverness**: Simple interfaces rather than dynamic generic component injection for different question types where feasible.
- [x] **Purposeful Documentation Comments**: Comprehensive JSDocs on `SurveyDefinition` store boundaries.

## Project Structure

### Documentation (this feature)

```text
specs/2-survey-management/
├── plan.md              # This file
├── research.md          # 
├── data-model.md        # 
├── quickstart.md        # 
└── tasks.md             # 
```

### Source Code (repository root)

```text
src/app/
├── core/
│   └── store/
│       └── surveys-collection/
│           ├── surveys-collection.store.ts 
│           └── surveys-collection.model.ts
└── surveys/
    └── management/
        ├── dashboard/
        │   ├── dashboard.component.ts (Smart parent)
        │   └── survey-card/ (Dumb child)
        └── creator/
            ├── creator.component.ts (Smart parent)
            └── question-builder/ (Dumb child)
```

**Structure Decision**: A new `management` module directory separates the core taking logic (`survey-flow`) from the dashboard and creation logic (`creator`). We use Smart Wrappers for `dashboard` and `creator`, keeping the internal UI blocks dumb.
