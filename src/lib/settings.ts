import {
  DEFAULT_STUDIO_SETTINGS,
  MAX_HASHTAG_COUNT,
  MAX_TITLE_COUNT,
  MIN_HASHTAG_COUNT,
  MIN_TITLE_COUNT,
  SETTINGS_STORAGE_KEY,
} from "./constants.ts";
import type { DescriptionStyle, StudioSettings } from "../types/idea.ts";

const SETTINGS_CHANGE_EVENT = "idea-machine:settings-change";

let cachedRaw: string | null = null;
let cachedSettings: StudioSettings = DEFAULT_STUDIO_SETTINGS;

function clampInt(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, Math.round(value)));
}

function isDescriptionStyle(value: unknown): value is DescriptionStyle {
  return value === "concise" || value === "balanced" || value === "detailed";
}

export function normalizeStudioSettings(raw: unknown): StudioSettings {
  if (!raw || typeof raw !== "object") {
    return DEFAULT_STUDIO_SETTINGS;
  }
  const obj = raw as Partial<StudioSettings>;
  return {
    titleCount: clampInt(
      obj.titleCount,
      MIN_TITLE_COUNT,
      MAX_TITLE_COUNT,
      DEFAULT_STUDIO_SETTINGS.titleCount
    ),
    hashtagCount: clampInt(
      obj.hashtagCount,
      MIN_HASHTAG_COUNT,
      MAX_HASHTAG_COUNT,
      DEFAULT_STUDIO_SETTINGS.hashtagCount
    ),
    descriptionStyle: isDescriptionStyle(obj.descriptionStyle)
      ? obj.descriptionStyle
      : DEFAULT_STUDIO_SETTINGS.descriptionStyle,
    includeCta:
      typeof obj.includeCta === "boolean"
        ? obj.includeCta
        : DEFAULT_STUDIO_SETTINGS.includeCta,
    saveToHistory:
      typeof obj.saveToHistory === "boolean"
        ? obj.saveToHistory
        : DEFAULT_STUDIO_SETTINGS.saveToHistory,
    autoScrollResults:
      typeof obj.autoScrollResults === "boolean"
        ? obj.autoScrollResults
        : DEFAULT_STUDIO_SETTINGS.autoScrollResults,
  };
}

export function getSettingsSnapshot(): StudioSettings {
  if (typeof window === "undefined") return DEFAULT_STUDIO_SETTINGS;
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) {
      cachedRaw = null;
      cachedSettings = DEFAULT_STUDIO_SETTINGS;
      return DEFAULT_STUDIO_SETTINGS;
    }
    if (raw === cachedRaw) {
      return cachedSettings;
    }
    const parsed: unknown = JSON.parse(raw);
    cachedRaw = raw;
    cachedSettings = normalizeStudioSettings(parsed);
    return cachedSettings;
  } catch {
    return DEFAULT_STUDIO_SETTINGS;
  }
}

export function getServerSettingsSnapshot(): StudioSettings {
  return DEFAULT_STUDIO_SETTINGS;
}

export function subscribeStudioSettings(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (!event.key || event.key === SETTINGS_STORAGE_KEY) {
      onStoreChange();
    }
  };
  const handleCustom = () => onStoreChange();

  window.addEventListener("storage", handleStorage);
  window.addEventListener(SETTINGS_CHANGE_EVENT, handleCustom);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(SETTINGS_CHANGE_EVENT, handleCustom);
  };
}

export function saveStudioSettings(next: StudioSettings): StudioSettings {
  const normalized = normalizeStudioSettings(next);
  if (typeof window === "undefined") return normalized;
  try {
    const serialized = JSON.stringify(normalized);
    cachedRaw = serialized;
    cachedSettings = normalized;
    window.localStorage.setItem(SETTINGS_STORAGE_KEY, serialized);
    window.dispatchEvent(new Event(SETTINGS_CHANGE_EVENT));
  } catch {
    // Ignore storage quota / private mode errors
  }
  return normalized;
}

export function resetStudioSettings(): StudioSettings {
  return saveStudioSettings(DEFAULT_STUDIO_SETTINGS);
}
