export interface SurveyMetadata {
  id: string;
  title: string;
  description: string;
  creatorId: string;
  createdAt: string;
  isPublic: boolean;
}

export interface SurveyDefinition {
  metadata: SurveyMetadata;
  q3Prompt: string;
  q4Prompt: string;
  topics: string[];
}
