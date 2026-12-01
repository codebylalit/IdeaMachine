import { flushSync } from "react-dom";
import { playThemeSwitchSound } from "./theme-sound.ts";

export type ThemeMode = "light" | "dark";

export interface ThemeTransitionOrigin {
  x: number;
  y: number;
}

const THEME_STORAGE_KEY = "idea-machine:theme:v1";
const THEME_EVENT = "idea-machine:theme-change";

let cachedTheme: ThemeMode = "light";
let initialized = false;

export function getThemeSnapshot(): ThemeMode {
  if (typeof window === "undefined") return "light";
  if (!initialized) {
    initialized = true;
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "dark" || saved === "light") {
        cachedTheme = saved;
      } else if (
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
      ) {
        cachedTheme = "dark";
      }
    } catch {
      cachedTheme = "light";
    }
  }
  return cachedTheme;
}

export function getServerThemeSnapshot(): ThemeMode {
  return "light";
}

export function subscribeTheme(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => { };
  const handleCustom = () => onStoreChange();
  const handleStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY) {
      initialized = false;
      onStoreChange();
    }
  };
  window.addEventListener(THEME_EVENT, handleCustom);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(THEME_EVENT, handleCustom);
    window.removeEventListener("storage", handleStorage);
  };
}

export function setThemeMode(mode: ThemeMode): void {
  cachedTheme = mode;
  initialized = true;
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle("dark", mode === "dark");
  }
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch {
      // Ignore storage quota or private mode errors
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }
}

let fadeTimer: number | null = null;

export function toggleThemeMode(origin?: ThemeTransitionOrigin): ThemeMode {
  const next: ThemeMode = getThemeSnapshot() === "dark" ? "light" : "dark";
  playThemeSwitchSound(next);

  if (typeof document !== "undefined") {
    const root = document.documentElement;
    const x = origin?.x ?? window.innerWidth - 64;
    const y = origin?.y ?? 32;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    root.style.setProperty("--theme-wipe-x", `${x}px`);
    root.style.setProperty("--theme-wipe-y", `${y}px`);
    root.style.setProperty("--theme-wipe-r", `${Math.ceil(maxRadius)}px`);

    const docWithTransition = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };

    if (typeof docWithTransition.startViewTransition === "function") {
      docWithTransition.startViewTransition(() => {
        flushSync(() => {
          setThemeMode(next);
        });
      });
      return next;
    }

    if (fadeTimer) {
      window.clearTimeout(fadeTimer);
    }
    root.classList.add("theme-chalk-fade");
    setThemeMode(next);
    fadeTimer = window.setTimeout(() => {
      root.classList.remove("theme-chalk-fade");
      fadeTimer = null;
    }, 760);
    return next;
  }

  setThemeMode(next);
  return next;
}
