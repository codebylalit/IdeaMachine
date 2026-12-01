import { HISTORY_STORAGE_KEY, MAX_HISTORY_ITEMS } from "@/lib/constants";
import type { GenerateRequest, GeneratedMetadata, HistoryEntry } from "@/types/idea";

const HISTORY_CHANGE_EVENT = "idea-machine:history-change";
const EMPTY_HISTORY: HistoryEntry[] = [];

let cachedRaw: string | null = null;
let cachedSnapshot: HistoryEntry[] = EMPTY_HISTORY;

function isValidHistoryEntry(item: unknown): item is HistoryEntry {
  if (!item || typeof item !== "object") return false;
  const entry = item as Record<string, unknown>;
  return (
    typeof entry.id === "string" &&
    typeof entry.createdAt === "string" &&
    Boolean(entry.input && typeof entry.input === "object") &&
    Boolean(entry.output && typeof entry.output === "object")
  );
}

export function getHistorySnapshot(): HistoryEntry[] {
  if (typeof window === "undefined") return EMPTY_HISTORY;
  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) {
      cachedRaw = null;
      cachedSnapshot = EMPTY_HISTORY;
      return EMPTY_HISTORY;
    }
    if (raw === cachedRaw) {
      return cachedSnapshot;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      cachedRaw = raw;
      cachedSnapshot = EMPTY_HISTORY;
      return EMPTY_HISTORY;
    }
    cachedRaw = raw;
    cachedSnapshot = parsed.filter(isValidHistoryEntry).slice(0, MAX_HISTORY_ITEMS);
    return cachedSnapshot;
  } catch {
    return EMPTY_HISTORY;
  }
}

export function getServerHistorySnapshot(): HistoryEntry[] {
  return EMPTY_HISTORY;
}

export function subscribeHistory(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const handleStorage = (event: StorageEvent) => {
    if (!event.key || event.key === HISTORY_STORAGE_KEY) {
      onStoreChange();
    }
  };
  const handleCustomChange = () => {
    onStoreChange();
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener(HISTORY_CHANGE_EVENT, handleCustomChange);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(HISTORY_CHANGE_EVENT, handleCustomChange);
  };
}

function notifyHistoryChange(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(HISTORY_CHANGE_EVENT));
  }
}

export function persistHistory(entries: HistoryEntry[]): void {
  if (typeof window === "undefined") return;
  try {
    const limited = entries.slice(0, MAX_HISTORY_ITEMS);
    const serialized = JSON.stringify(limited);
    cachedRaw = serialized;
    cachedSnapshot = limited;
    window.localStorage.setItem(HISTORY_STORAGE_KEY, serialized);
    notifyHistoryChange();
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function createHistoryEntry(
  input: GenerateRequest,
  output: GeneratedMetadata
): HistoryEntry {
  const id =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

  return {
    id,
    createdAt: new Date().toISOString(),
    input,
    output,
  };
}

export function addHistoryEntry(
  current: HistoryEntry[],
  input: GenerateRequest,
  output: GeneratedMetadata
): HistoryEntry[] {
  const nextEntry = createHistoryEntry(input, output);
  const next = [nextEntry, ...current].slice(0, MAX_HISTORY_ITEMS);
  persistHistory(next);
  return next;
}

export function removeHistoryEntry(
  current: HistoryEntry[],
  id: string
): HistoryEntry[] {
  const next = current.filter((entry) => entry.id !== id);
  persistHistory(next);
  return next;
}

export function clearHistoryEntries(): HistoryEntry[] {
  if (typeof window !== "undefined") {
    try {
      cachedRaw = null;
      cachedSnapshot = EMPTY_HISTORY;
      window.localStorage.removeItem(HISTORY_STORAGE_KEY);
      notifyHistoryChange();
    } catch {
      // Ignore storage access errors
    }
  }
  return EMPTY_HISTORY;
}
