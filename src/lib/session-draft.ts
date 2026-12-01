import {
  DEFAULT_CONTENT_TYPE,
  DEFAULT_LANGUAGE,
  DEFAULT_TONE,
} from "./constants.ts";
import type {
  ContentType,
  CreativeTone,
  GeneratedMetadata,
  LanguageOption,
} from "../types/idea.ts";

export interface StudioSessionDraft {
  idea: string;
  contentType: ContentType;
  tone: CreativeTone;
  language: LanguageOption;
  studioView: "form" | "results";
  results: GeneratedMetadata | null;
  selectedTitleIndex: number;
  editedDescription: string;
  activeHashtags: string[];
}

const DRAFT_KEY = "idea-machine:session-draft:v1";
const DRAFT_EVENT = "idea-machine:session-draft-change";

export const DEFAULT_SESSION_DRAFT: StudioSessionDraft = {
  idea: "",
  contentType: DEFAULT_CONTENT_TYPE,
  tone: DEFAULT_TONE,
  language: DEFAULT_LANGUAGE,
  studioView: "form",
  results: null,
  selectedTitleIndex: 0,
  editedDescription: "",
  activeHashtags: [],
};

let cachedRaw: string | null = null;
let cachedDraft: StudioSessionDraft = DEFAULT_SESSION_DRAFT;

export function getDraftSnapshot(): StudioSessionDraft {
  if (typeof window === "undefined") return DEFAULT_SESSION_DRAFT;
  try {
    const raw = window.sessionStorage.getItem(DRAFT_KEY);
    if (!raw) {
      cachedRaw = null;
      cachedDraft = DEFAULT_SESSION_DRAFT;
      return DEFAULT_SESSION_DRAFT;
    }
    if (raw === cachedRaw) {
      return cachedDraft;
    }
    const parsed = JSON.parse(raw) as Partial<StudioSessionDraft>;
    cachedRaw = raw;
    cachedDraft = {
      idea: typeof parsed.idea === "string" ? parsed.idea : "",
      contentType:
        parsed.contentType === "music" || parsed.contentType === "film"
          ? parsed.contentType
          : DEFAULT_CONTENT_TYPE,
      tone:
        typeof parsed.tone === "string"
          ? (parsed.tone as CreativeTone)
          : DEFAULT_TONE,
      language:
        typeof parsed.language === "string"
          ? (parsed.language as LanguageOption)
          : DEFAULT_LANGUAGE,
      studioView:
        parsed.studioView === "results" && parsed.results
          ? "results"
          : "form",
      results:
        parsed.results &&
        Array.isArray(parsed.results.titles) &&
        typeof parsed.results.description === "string" &&
        Array.isArray(parsed.results.hashtags)
          ? parsed.results
          : null,
      selectedTitleIndex:
        typeof parsed.selectedTitleIndex === "number"
          ? parsed.selectedTitleIndex
          : 0,
      editedDescription:
        typeof parsed.editedDescription === "string"
          ? parsed.editedDescription
          : "",
      activeHashtags: Array.isArray(parsed.activeHashtags)
        ? parsed.activeHashtags.filter((t): t is string => typeof t === "string")
        : [],
    };
    return cachedDraft;
  } catch {
    return DEFAULT_SESSION_DRAFT;
  }
}

export function getServerDraftSnapshot(): StudioSessionDraft {
  return DEFAULT_SESSION_DRAFT;
}

export function subscribeSessionDraft(
  onStoreChange: () => void
): () => void {
  if (typeof window === "undefined") return () => {};
  const handle = () => onStoreChange();
  window.addEventListener(DRAFT_EVENT, handle);
  return () => window.removeEventListener(DRAFT_EVENT, handle);
}

export function updateSessionDraft(
  updater: (prev: StudioSessionDraft) => StudioSessionDraft
): void {
  const current = getDraftSnapshot();
  const next = updater(current);
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(next);
    cachedRaw = serialized;
    cachedDraft = next;
    window.sessionStorage.setItem(DRAFT_KEY, serialized);
    window.dispatchEvent(new Event(DRAFT_EVENT));
  } catch {
    // Ignore sessionStorage quota or private mode errors
  }
}

export function clearSessionDraft(): void {
  if (typeof window === "undefined") return;
  try {
    cachedRaw = null;
    cachedDraft = DEFAULT_SESSION_DRAFT;
    window.sessionStorage.removeItem(DRAFT_KEY);
    window.dispatchEvent(new Event(DRAFT_EVENT));
  } catch {
    // Ignore sessionStorage errors
  }
}
