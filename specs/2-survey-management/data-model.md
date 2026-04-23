# Phase 1: Data Model - Survey Selection and Creation

## Key Entities

### SurveyMetadata
Represents the top-level searchable entity for the dashboard.
- `id`: string (UUID)
- `title`: string
- `description`: string
- `creatorId`: string (User mapping)
- `createdAt`: ISO Date String
- `isPublic`: boolean (Visibility Toggle)

### QuestionDefinition
Represents individual customized questions in the survey builder.
- `id`: string (UUID)
- `type`: 'TEXT' | 'MULTIPLE_CHOICE' | 'CHECKBOXES' | 'RATING_SCALE'
- `prompt`: string
- `options`: string[] (Optional, only for multiple choice / checkboxes)
- `required`: boolean

### SurveyDefinition
The underlying holistic structure bound to metadata.
- `metadata`: SurveyMetadata
- `questions`: QuestionDefinition[]
