import type {
  ContentType,
  CreativeTone,
  DescriptionStyle,
  ExamplePrompt,
  LanguageOption,
  StudioSettings,
} from "../types/idea.ts";

export const MIN_IDEA_LENGTH = 3;
export const MAX_IDEA_LENGTH = 1000;
export const MAX_TITLE_LENGTH = 99;
export const REQUIRED_TITLE_COUNT = 5;
export const REQUIRED_HASHTAG_COUNT = 12;
export const MIN_TITLE_COUNT = 1;
export const MAX_TITLE_COUNT = 50;
export const MIN_HASHTAG_COUNT = 1;
export const MAX_HASHTAG_COUNT = 60;
export const MAX_HISTORY_ITEMS = 10;
export const HISTORY_STORAGE_KEY = "idea-machine:history:v1";
export const SETTINGS_STORAGE_KEY = "idea-machine:settings:v1";

export const DEFAULT_STUDIO_SETTINGS: StudioSettings = {
  titleCount: REQUIRED_TITLE_COUNT,
  hashtagCount: REQUIRED_HASHTAG_COUNT,
  descriptionStyle: "balanced",
  includeCta: true,
  saveToHistory: true,
  autoScrollResults: true,
};

export const DESCRIPTION_STYLE_OPTIONS: ReadonlyArray<{
  value: DescriptionStyle;
  label: string;
  hint: string;
}> = [
  {
    value: "concise",
    label: "Short & Punchy",
    hint: "2–3 tight lines",
  },
  {
    value: "balanced",
    label: "Balanced",
    hint: "2–3 natural paragraphs",
  },
  {
    value: "detailed",
    label: "Detailed & Rich",
    hint: "Story, mood & discovery hooks",
  },
] as const;

export const DEFAULT_TONE: CreativeTone = "Cinematic";
export const DEFAULT_LANGUAGE: LanguageOption = "English";
export const DEFAULT_CONTENT_TYPE: ContentType = "music";

export const CREATIVE_TONES: readonly CreativeTone[] = [
  "Cinematic",
  "Emotional",
  "Catchy",
  "Mysterious",
  "Professional",
  "Energetic",
] as const;

export const LANGUAGE_OPTIONS: readonly LanguageOption[] = [
  "English",
  "Hindi",
  "Hinglish",
  "Spanish",
  "French",
] as const;

export const IDEA_PLACEHOLDERS: Record<ContentType, string> = {
  music: "A dreamy indie song about missing someone you used to know...",
  film: "A psychological short film about a man who receives a message from his future self...",
};

export const EXAMPLE_PROMPTS: readonly ExamplePrompt[] = [
  {
    id: "midnight-in-tokyo",
    title: "Midnight in Tokyo",
    description:
      "A cinematic synthwave track inspired by late-night city drives.",
    contentType: "music",
    tone: "Cinematic",
    bgColor: "#FFF0A6",
  },
  {
    id: "the-last-letter",
    title: "The Last Letter",
    description: "An emotional short film about an unopened letter.",
    contentType: "film",
    tone: "Emotional",
    bgColor: "#F5CFDB",
  },
  {
    id: "somewhere-between-us",
    title: "Somewhere Between Us",
    description: "An indie love song about two people drifting apart.",
    contentType: "music",
    tone: "Emotional",
    bgColor: "#D5EDF0",
  },
  {
    id: "03-17-am",
    title: "03:17 AM",
    description: "A psychological thriller about a mysterious phone call.",
    contentType: "film",
    tone: "Mysterious",
    bgColor: "#D6E4BD",
  },
] as const;

export const LOADING_MESSAGES: readonly string[] = [
  "Finding the right words...",
  "Brewing a little creativity...",
  "Making your idea shine...",
  "Almost ready for the spotlight...",
] as const;

export const MARQUEE_TEXT =
  "MAKE SOMETHING GREAT ✳ FROM IDEA TO UPLOAD ✳ LESS WRITING, MORE CREATING ✳";
