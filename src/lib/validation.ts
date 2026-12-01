import {
  CREATIVE_TONES,
  DEFAULT_STUDIO_SETTINGS,
  LANGUAGE_OPTIONS,
  MAX_HASHTAG_COUNT,
  MAX_IDEA_LENGTH,
  MAX_TITLE_COUNT,
  MAX_TITLE_LENGTH,
  MIN_HASHTAG_COUNT,
  MIN_IDEA_LENGTH,
  MIN_TITLE_COUNT,
  REQUIRED_HASHTAG_COUNT,
  REQUIRED_TITLE_COUNT,
} from "./constants.ts";
import type {
  ContentType,
  CreativeTone,
  DescriptionStyle,
  GenerateRequest,
  GeneratedMetadata,
  LanguageOption,
} from "../types/idea.ts";

export type ValidationResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; field?: string };

const CONTENT_TYPES: readonly ContentType[] = ["music", "film"];
const DESCRIPTION_STYLES: readonly DescriptionStyle[] = [
  "concise",
  "balanced",
  "detailed",
];

export function isContentType(value: unknown): value is ContentType {
  return (
    typeof value === "string" &&
    CONTENT_TYPES.includes(value as ContentType)
  );
}

export function isCreativeTone(value: unknown): value is CreativeTone {
  return (
    typeof value === "string" &&
    CREATIVE_TONES.includes(value as CreativeTone)
  );
}

export function isLanguageOption(value: unknown): value is LanguageOption {
  return (
    typeof value === "string" &&
    LANGUAGE_OPTIONS.includes(value as LanguageOption)
  );
}

export function isDescriptionStyle(value: unknown): value is DescriptionStyle {
  return (
    typeof value === "string" &&
    DESCRIPTION_STYLES.includes(value as DescriptionStyle)
  );
}

/**
 * Validates client and server inputs for metadata generation.
 */
export function validateGenerateInput(
  raw: unknown
): ValidationResult<GenerateRequest> {
  if (!raw || typeof raw !== "object") {
    return {
      ok: false,
      error: "Please provide a valid request payload.",
    };
  }

  const record = raw as Record<string, unknown>;

  if (!isContentType(record.contentType)) {
    return {
      ok: false,
      field: "contentType",
      error: "Please select either Music or Film.",
    };
  }

  if (typeof record.idea !== "string") {
    return {
      ok: false,
      field: "idea",
      error: "Please describe your song or film idea.",
    };
  }

  const trimmedIdea = record.idea.trim();

  if (trimmedIdea.length === 0) {
    return {
      ok: false,
      field: "idea",
      error: "Tell us a little about your idea before generating.",
    };
  }

  if (trimmedIdea.length < MIN_IDEA_LENGTH) {
    return {
      ok: false,
      field: "idea",
      error: `Please share at least ${MIN_IDEA_LENGTH} characters so the AI has enough context.`,
    };
  }

  if (trimmedIdea.length > MAX_IDEA_LENGTH) {
    return {
      ok: false,
      field: "idea",
      error: `Please keep your idea under ${MAX_IDEA_LENGTH.toLocaleString()} characters.`,
    };
  }

  if (!isCreativeTone(record.tone)) {
    return {
      ok: false,
      field: "tone",
      error: "Please choose one of the available creative tones.",
    };
  }

  if (!isLanguageOption(record.language)) {
    return {
      ok: false,
      field: "language",
      error: "Please choose one of the supported languages.",
    };
  }

  let titleCount = DEFAULT_STUDIO_SETTINGS.titleCount;
  if (record.titleCount !== undefined) {
    if (
      typeof record.titleCount !== "number" ||
      !Number.isInteger(record.titleCount) ||
      record.titleCount < MIN_TITLE_COUNT ||
      record.titleCount > MAX_TITLE_COUNT
    ) {
      return {
        ok: false,
        field: "titleCount",
        error: `Title count must be between ${MIN_TITLE_COUNT} and ${MAX_TITLE_COUNT}.`,
      };
    }
    titleCount = record.titleCount;
  }

  let hashtagCount = DEFAULT_STUDIO_SETTINGS.hashtagCount;
  if (record.hashtagCount !== undefined) {
    if (
      typeof record.hashtagCount !== "number" ||
      !Number.isInteger(record.hashtagCount) ||
      record.hashtagCount < MIN_HASHTAG_COUNT ||
      record.hashtagCount > MAX_HASHTAG_COUNT
    ) {
      return {
        ok: false,
        field: "hashtagCount",
        error: `Hashtag count must be between ${MIN_HASHTAG_COUNT} and ${MAX_HASHTAG_COUNT}.`,
      };
    }
    hashtagCount = record.hashtagCount;
  }

  let descriptionStyle = DEFAULT_STUDIO_SETTINGS.descriptionStyle;
  if (record.descriptionStyle !== undefined) {
    if (!isDescriptionStyle(record.descriptionStyle)) {
      return {
        ok: false,
        field: "descriptionStyle",
        error: "Please choose a valid description style.",
      };
    }
    descriptionStyle = record.descriptionStyle;
  }

  const includeCta =
    typeof record.includeCta === "boolean"
      ? record.includeCta
      : DEFAULT_STUDIO_SETTINGS.includeCta;

  return {
    ok: true,
    data: {
      idea: trimmedIdea,
      contentType: record.contentType,
      tone: record.tone,
      language: record.language,
      titleCount,
      hashtagCount,
      descriptionStyle,
      includeCta,
    },
  };
}

/**
 * Normalizes a generated title so it stays single-line and strictly under 100 characters.
 */
export function normalizeTitle(rawTitle: string): string {
  const collapsed = rawTitle.replace(/\s+/g, " ").trim();
  if (collapsed.length <= MAX_TITLE_LENGTH) {
    return collapsed;
  }

  const sliced = collapsed.slice(0, MAX_TITLE_LENGTH);
  const lastSpace = sliced.lastIndexOf(" ");
  if (lastSpace > 50) {
    return sliced.slice(0, lastSpace).trim();
  }
  return sliced.trim();
}

/**
 * Normalizes a hashtag token into a single `#Word` tag without whitespace.
 */
export function normalizeHashtag(rawTag: string): string | null {
  const withoutSpaces = rawTag.trim().replace(/\s+/g, "");
  if (!withoutSpaces) {
    return null;
  }

  const body = withoutSpaces.replace(/^#+/, "").replace(/[^\p{L}\p{N}_]/gu, "");
  if (!body) {
    return null;
  }

  return `#${body}`;
}

export interface AiValidationOptions {
  expectedTitleCount?: number;
  expectedHashtagCount?: number;
}

/**
 * Parses and validates the structured JSON output returned by Gemini.
 */
export function validateAndNormalizeAiResponse(
  raw: unknown,
  options?: AiValidationOptions
): ValidationResult<GeneratedMetadata> {
  const expectedTitleCount =
    options?.expectedTitleCount ?? REQUIRED_TITLE_COUNT;
  const expectedHashtagCount =
    options?.expectedHashtagCount ?? REQUIRED_HASHTAG_COUNT;

  const minRequiredTitles =
    expectedTitleCount <= REQUIRED_TITLE_COUNT
      ? expectedTitleCount
      : Math.max(REQUIRED_TITLE_COUNT, Math.floor(expectedTitleCount * 0.7));
  const minRequiredHashtags =
    expectedHashtagCount <= REQUIRED_HASHTAG_COUNT
      ? expectedHashtagCount
      : Math.max(
          REQUIRED_HASHTAG_COUNT,
          Math.floor(expectedHashtagCount * 0.7)
        );

  let parsed: unknown = raw;

  if (typeof raw === "string") {
    const cleaned = raw
      .trim()
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "");
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      return {
        ok: false,
        error: "AI response was not valid JSON.",
      };
    }
  }

  if (!parsed || typeof parsed !== "object") {
    return {
      ok: false,
      error: "AI response had an unexpected shape.",
    };
  }

  const data = parsed as Record<string, unknown>;

  if (!Array.isArray(data.titles)) {
    return {
      ok: false,
      error: "AI response is missing the titles list.",
    };
  }

  const seenTitles = new Set<string>();
  const normalizedTitles: string[] = [];

  for (const item of data.titles) {
    if (typeof item !== "string") continue;
    const title = normalizeTitle(item);
    const key = title.toLowerCase();
    if (title && !seenTitles.has(key)) {
      seenTitles.add(key);
      normalizedTitles.push(title);
    }
    if (normalizedTitles.length === expectedTitleCount) break;
  }

  if (normalizedTitles.length < minRequiredTitles) {
    return {
      ok: false,
      error: `Expected ${expectedTitleCount} unique titles from AI, received ${normalizedTitles.length}.`,
    };
  }

  if (typeof data.description !== "string") {
    return {
      ok: false,
      error: "AI response is missing the description.",
    };
  }

  const normalizedDescription = data.description.replace(/\r\n/g, "\n").trim();
  if (!normalizedDescription) {
    return {
      ok: false,
      error: "AI returned an empty description.",
    };
  }

  if (!Array.isArray(data.hashtags)) {
    return {
      ok: false,
      error: "AI response is missing hashtags.",
    };
  }

  const seenTags = new Set<string>();
  const normalizedHashtags: string[] = [];

  for (const item of data.hashtags) {
    if (typeof item !== "string") continue;
    const tag = normalizeHashtag(item);
    if (!tag) continue;
    const key = tag.toLowerCase();
    if (!seenTags.has(key)) {
      seenTags.add(key);
      normalizedHashtags.push(tag);
    }
    if (normalizedHashtags.length === expectedHashtagCount) break;
  }

  if (normalizedHashtags.length < minRequiredHashtags) {
    return {
      ok: false,
      error: `Expected ${expectedHashtagCount} unique hashtags from AI, received ${normalizedHashtags.length}.`,
    };
  }

  return {
    ok: true,
    data: {
      titles: normalizedTitles,
      description: normalizedDescription,
      hashtags: normalizedHashtags,
    },
  };
}
