export type ContentType = "music" | "film";

export type CreativeTone =
  | "Cinematic"
  | "Emotional"
  | "Catchy"
  | "Mysterious"
  | "Professional"
  | "Energetic";

export type LanguageOption =
  | "English"
  | "Hindi"
  | "Hinglish"
  | "Spanish"
  | "French";

export type DescriptionStyle = "concise" | "balanced" | "detailed";

export interface StudioSettings {
  titleCount: number;
  hashtagCount: number;
  descriptionStyle: DescriptionStyle;
  includeCta: boolean;
  saveToHistory: boolean;
  autoScrollResults: boolean;
}

export interface GenerateRequest {
  idea: string;
  contentType: ContentType;
  tone: CreativeTone;
  language: LanguageOption;
  titleCount?: number;
  hashtagCount?: number;
  descriptionStyle?: DescriptionStyle;
  includeCta?: boolean;
}

export interface GeneratedMetadata {
  titles: string[];
  description: string;
  hashtags: string[];
}

export interface HistoryEntry {
  id: string;
  createdAt: string;
  input: GenerateRequest;
  output: GeneratedMetadata;
}

export interface ExamplePrompt {
  id: string;
  title: string;
  description: string;
  contentType: ContentType;
  tone: CreativeTone;
  bgColor: string;
}

export type ApiErrorCode =
  | "VALIDATION_ERROR"
  | "MISSING_API_KEY"
  | "RATE_LIMITED"
  | "QUOTA_EXCEEDED"
  | "TIMEOUT"
  | "INVALID_AI_RESPONSE"
  | "GENERATION_FAILED";

export interface ApiErrorResponse {
  error: string;
  code: ApiErrorCode;
  retryable: boolean;
}
