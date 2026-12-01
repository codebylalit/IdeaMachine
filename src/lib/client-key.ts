export interface ClientApiConfig {
  apiKey: string;
  model: string;
}

export const DEFAULT_CLIENT_MODEL = "gemini-3.8-flash";

export const SUPPORTED_CLIENT_MODELS = [
  { id: "gemini-3.8-flash", label: "Gemini 3.8 Flash (Fast & Recommended)" },
  { id: "gemini-3.5-flash-lite", label: "Gemini 3.5 Flash-Lite (Ultra Fast)" },
  { id: "gemini-2.5-flash", label: "Gemini 2.5 Flash (Compatibility)" },
] as const;

const RETIRED_MODELS = new Set([
  "gemini-2.0-flash",
  "gemini-2.0-flash-lite",
  "gemini-1.5-flash",
  "gemini-1.5-pro",
]);

const SESSION_KEY = "idea-machine:client-gemini:v1";
const CONFIG_EVENT = "idea-machine:client-gemini-change";

let cachedRaw: string | null = null;
let cachedConfig: ClientApiConfig | null = null;

export function normalizeModelSelection(model: unknown): string {
  if (typeof model !== "string" || !model.trim()) {
    return DEFAULT_CLIENT_MODEL;
  }
  const trimmed = model.trim();
  if (RETIRED_MODELS.has(trimmed)) {
    return DEFAULT_CLIENT_MODEL;
  }
  return trimmed;
}

export function getClientApiSnapshot(): ClientApiConfig | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) {
      cachedRaw = null;
      cachedConfig = null;
      return null;
    }
    if (raw === cachedRaw) {
      return cachedConfig;
    }
    const parsed = JSON.parse(raw) as Partial<ClientApiConfig>;
    if (!parsed || typeof parsed.apiKey !== "string" || !parsed.apiKey.trim()) {
      cachedRaw = raw;
      cachedConfig = null;
      return null;
    }
    cachedRaw = raw;
    cachedConfig = {
      apiKey: parsed.apiKey.trim(),
      model: normalizeModelSelection(parsed.model),
    };
    return cachedConfig;
  } catch {
    return null;
  }
}

export function getServerApiSnapshot(): ClientApiConfig | null {
  return null;
}

export function subscribeClientApiConfig(
  onStoreChange: () => void
): () => void {
  if (typeof window === "undefined") return () => {};
  const handleChange = () => onStoreChange();
  window.addEventListener(CONFIG_EVENT, handleChange);
  return () => window.removeEventListener(CONFIG_EVENT, handleChange);
}

export function saveClientApiConfig(config: ClientApiConfig): void {
  if (typeof window === "undefined") return;
  try {
    const clean: ClientApiConfig = {
      apiKey: config.apiKey.trim(),
      model: normalizeModelSelection(config.model),
    };
    const serialized = JSON.stringify(clean);
    cachedRaw = serialized;
    cachedConfig = clean;
    window.sessionStorage.setItem(SESSION_KEY, serialized);
    window.dispatchEvent(new Event(CONFIG_EVENT));
  } catch {
    // Ignore sessionStorage errors gracefully
  }
}

export function clearClientApiConfig(): void {
  if (typeof window === "undefined") return;
  try {
    cachedRaw = null;
    cachedConfig = null;
    window.sessionStorage.removeItem(SESSION_KEY);
    window.dispatchEvent(new Event(CONFIG_EVENT));
  } catch {
    // Ignore sessionStorage errors gracefully
  }
}
