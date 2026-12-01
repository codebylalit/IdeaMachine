"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  KeyRound,
  Minus,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import {
  SUPPORTED_CLIENT_MODELS,
  type ClientApiConfig,
} from "@/lib/client-key";
import {
  DEFAULT_STUDIO_SETTINGS,
  DESCRIPTION_STYLE_OPTIONS,
  MAX_HASHTAG_COUNT,
  MAX_TITLE_COUNT,
  MIN_HASHTAG_COUNT,
  MIN_TITLE_COUNT,
} from "@/lib/constants";
import type { ThemeMode } from "@/lib/theme";
import type { StudioSettings } from "@/types/idea";

export type SettingsTab = "output" | "ai";

interface StudioSettingsModalProps {
  isOpen: boolean;
  initialTab?: SettingsTab;
  theme?: ThemeMode;
  serverConfigured: boolean;
  currentSettings: StudioSettings;
  currentApiConfig: ClientApiConfig | null;
  onClose: () => void;
  onSaveSettings: (settings: StudioSettings) => void;
  onResetSettings: () => void;
  onSaveApiConfig: (config: ClientApiConfig) => void;
  onClearApiConfig: () => void;
  onPreviewDemo: () => void;
}

const TITLE_PRESETS = [3, 5, 8, 10, 15] as const;
const HASHTAG_PRESETS = [5, 12, 18, 25, 30] as const;

export function StudioSettingsModal({
  isOpen,
  initialTab = "output",
  theme = "light",
  serverConfigured,
  currentSettings,
  currentApiConfig,
  onClose,
  onSaveSettings,
  onResetSettings,
  onSaveApiConfig,
  onClearApiConfig,
  onPreviewDemo,
}: StudioSettingsModalProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>(initialTab);
  const [draftSettings, setDraftSettings] =
    useState<StudioSettings>(currentSettings);
  const [titleInputText, setTitleInputText] = useState(
    String(currentSettings.titleCount)
  );
  const [hashtagInputText, setHashtagInputText] = useState(
    String(currentSettings.hashtagCount)
  );

  const [apiKey, setApiKey] = useState(currentApiConfig?.apiKey ?? "");
  const [model, setModel] = useState(
    currentApiConfig?.model ?? SUPPORTED_CLIENT_MODELS[0].id
  );
  const [showKey, setShowKey] = useState(false);
  const [keyError, setKeyError] = useState<string | null>(null);

  const keyInputRef = useRef<HTMLInputElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => {
      setActiveTab(initialTab);
      setDraftSettings(currentSettings);
      setTitleInputText(String(currentSettings.titleCount));
      setHashtagInputText(String(currentSettings.hashtagCount));
      setApiKey(currentApiConfig?.apiKey ?? "");
      setModel(currentApiConfig?.model ?? SUPPORTED_CLIENT_MODELS[0].id);
      setKeyError(null);
      if (initialTab === "ai") {
        keyInputRef.current?.focus();
      } else {
        closeBtnRef.current?.focus();
      }
    }, 30);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, initialTab, currentSettings, currentApiConfig, onClose]);

  function updateCount(
    field: "titleCount" | "hashtagCount",
    nextVal: number,
    min: number,
    max: number
  ) {
    const clamped = Math.min(max, Math.max(min, Math.round(nextVal)));
    setDraftSettings((prev) => ({ ...prev, [field]: clamped }));
    if (field === "titleCount") {
      setTitleInputText(String(clamped));
    } else {
      setHashtagInputText(String(clamped));
    }
  }

  function handleNumericTextChange(
    field: "titleCount" | "hashtagCount",
    raw: string,
    min: number,
    max: number
  ) {
    const digitsOnly = raw.replace(/[^\d]/g, "");
    if (field === "titleCount") {
      setTitleInputText(digitsOnly);
    } else {
      setHashtagInputText(digitsOnly);
    }
    if (digitsOnly === "") return;
    const parsed = Number.parseInt(digitsOnly, 10);
    if (!Number.isNaN(parsed)) {
      const clamped = Math.min(max, Math.max(min, parsed));
      setDraftSettings((prev) => ({ ...prev, [field]: clamped }));
    }
  }

  function commitNumericInput(
    field: "titleCount" | "hashtagCount",
    min: number,
    max: number
  ) {
    const text = field === "titleCount" ? titleInputText : hashtagInputText;
    const parsed = Number.parseInt(text, 10);
    const fallback = draftSettings[field];
    const nextVal = Number.isNaN(parsed)
      ? fallback
      : Math.min(max, Math.max(min, parsed));
    updateCount(field, nextVal, min, max);
  }

  function handleSaveAll(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsedTitles = Number.parseInt(titleInputText, 10);
    const parsedTags = Number.parseInt(hashtagInputText, 10);
    const finalizedSettings: StudioSettings = {
      ...draftSettings,
      titleCount: Number.isNaN(parsedTitles)
        ? draftSettings.titleCount
        : Math.min(MAX_TITLE_COUNT, Math.max(MIN_TITLE_COUNT, parsedTitles)),
      hashtagCount: Number.isNaN(parsedTags)
        ? draftSettings.hashtagCount
        : Math.min(
            MAX_HASHTAG_COUNT,
            Math.max(MIN_HASHTAG_COUNT, parsedTags)
          ),
    };

    const trimmedKey = apiKey.trim();
    if (activeTab === "ai" && !trimmedKey && !serverConfigured && !currentApiConfig) {
      setKeyError("Paste a Gemini API key, or preview a sample demo below.");
      return;
    }

    onSaveSettings(finalizedSettings);
    if (trimmedKey) {
      onSaveApiConfig({ apiKey: trimmedKey, model });
    }
    onClose();
  }

  function handleReset() {
    setDraftSettings(DEFAULT_STUDIO_SETTINGS);
    setTitleInputText(String(DEFAULT_STUDIO_SETTINGS.titleCount));
    setHashtagInputText(String(DEFAULT_STUDIO_SETTINGS.hashtagCount));
    onResetSettings();
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="studio-settings-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/50 backdrop-blur-[1px]"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 flex max-h-[92dvh] sm:max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl sm:rounded-2xl bg-cream zine-card"
          >
            {/* Header */}
            <div className="border-b-[1.5px] border-ink bg-butter-yellow px-4 py-3.5 sm:px-6 sm:py-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-ink/80">
                    <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={2.2} />
                    <span>Studio Preferences</span>
                  </span>
                  <h2
                    id="studio-settings-title"
                    className="mt-0.5 text-2xl font-extrabold tracking-tight text-ink"
                  >
                    Customize{" "}
                    <span className="font-serif italic font-semibold">
                      HookCraft.
                    </span>
                  </h2>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close Studio Settings"
                  className="tactile-pill flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink bg-white text-ink hover:bg-soft-pink cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={2.5} />
                </button>
              </div>

              {/* Juicy Jelly-Pill Tab Switcher */}
              <div
                role="tablist"
                aria-label="Settings sections"
                className="relative mt-4 grid w-full max-w-[340px] grid-cols-2 overflow-hidden rounded-full border-[1.5px] border-ink bg-white p-1 shadow-[2px_2px_0px_#252321]"
              >
                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    left: activeTab === "output" ? "4px" : "50%",
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 22,
                    mass: 0.9,
                  }}
                  className="pointer-events-none absolute top-1 bottom-1 w-[calc(50%-4px)]"
                >
                  <motion.div
                    key={activeTab}
                    initial={{ scaleX: 1.08, scaleY: 0.92 }}
                    animate={{
                      scaleX: 1,
                      scaleY: 1,
                      backgroundColor:
                        activeTab === "output"
                          ? theme === "dark"
                            ? "#442834"
                            : "#F5CFDB"
                          : theme === "dark"
                            ? "#223B40"
                            : "#D5EDF0",
                    }}
                    transition={{
                      scaleX: { type: "spring", stiffness: 320, damping: 20 },
                      scaleY: { type: "spring", stiffness: 320, damping: 20 },
                      backgroundColor: { duration: 0.28, ease: "easeInOut" },
                    }}
                    className="h-full w-full rounded-full border border-ink/80"
                  />
                </motion.div>

                {(
                  [
                    {
                      id: "output" as const,
                      label: "Output & Qty",
                      icon: Sparkles,
                    },
                    {
                      id: "ai" as const,
                      label: "AI Key & Model",
                      icon: KeyRound,
                    },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <motion.button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      whileTap={{ scale: 0.94, y: 1 }}
                      transition={{ type: "spring", stiffness: 500, damping: 20 }}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                        isActive ? "text-ink" : "text-ink/65 hover:text-ink"
                      }`}
                    >
                      <motion.span
                        animate={isActive ? { scale: [0.85, 1.2, 1], rotate: [0, -8, 0] } : { scale: 1 }}
                        transition={{ duration: 0.28 }}
                        className="inline-flex"
                      >
                        <Icon className="h-3.5 w-3.5" strokeWidth={2.3} />
                      </motion.span>
                      <span>{tab.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Anchored Scrollable Body (keeps modal shell steady when switching tabs) */}
            <form
              onSubmit={handleSaveAll}
              className="flex min-h-0 flex-1 flex-col overflow-hidden"
            >
              <div className="min-h-0 flex-1 sm:flex-none sm:h-[460px] overflow-y-auto overscroll-contain p-4 sm:p-6">
                <AnimatePresence mode="wait" initial={false}>
                  {activeTab === "output" ? (
                    <motion.div
                      key="tab-output"
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 16 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-5"
                    >
                  {/* Number of Titles */}
                  <div className="rounded-xl border-[1.5px] border-ink bg-soft-pink/45 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <label
                          htmlFor="title-count-slider"
                          className="block text-sm font-extrabold text-ink"
                        >
                          YouTube Titles
                        </label>
                        <p className="text-xs text-ink/70 font-medium">
                          Choose from {MIN_TITLE_COUNT} to {MAX_TITLE_COUNT}{" "}
                          unique titles per generation.
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-ink bg-white px-2 py-1">
                        <button
                          type="button"
                          aria-label="Decrease title count"
                          disabled={draftSettings.titleCount <= MIN_TITLE_COUNT}
                          onClick={() =>
                            updateCount(
                              "titleCount",
                              draftSettings.titleCount - 1,
                              MIN_TITLE_COUNT,
                              MAX_TITLE_COUNT
                            )
                          }
                          className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-cream disabled:opacity-40 cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" strokeWidth={2.5} />
                        </button>
                        <input
                          type="text"
                          inputMode="numeric"
                          aria-label="Custom number of YouTube titles"
                          value={titleInputText}
                          onChange={(e) =>
                            handleNumericTextChange(
                              "titleCount",
                              e.target.value,
                              MIN_TITLE_COUNT,
                              MAX_TITLE_COUNT
                            )
                          }
                          onBlur={() =>
                            commitNumericInput(
                              "titleCount",
                              MIN_TITLE_COUNT,
                              MAX_TITLE_COUNT
                            )
                          }
                          className="studio-input w-12 rounded-md border border-ink/20 bg-cream/60 py-0.5 text-center font-mono text-base sm:text-sm font-bold text-ink transition-colors focus:bg-butter-yellow focus:outline-none"
                        />
                        <button
                          type="button"
                          aria-label="Increase title count"
                          disabled={draftSettings.titleCount >= MAX_TITLE_COUNT}
                          onClick={() =>
                            updateCount(
                              "titleCount",
                              draftSettings.titleCount + 1,
                              MIN_TITLE_COUNT,
                              MAX_TITLE_COUNT
                            )
                          }
                          className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-cream disabled:opacity-40 cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
                        </button>
                      </div>
                    </div>

                    <input
                      id="title-count-slider"
                      type="range"
                      min={MIN_TITLE_COUNT}
                      max={25}
                      value={Math.min(25, draftSettings.titleCount)}
                      onChange={(e) =>
                        updateCount(
                          "titleCount",
                          Number(e.target.value),
                          MIN_TITLE_COUNT,
                          MAX_TITLE_COUNT
                        )
                      }
                      className="mt-3 w-full accent-ink cursor-pointer focus:outline-none"
                    />

                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {TITLE_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() =>
                            updateCount(
                              "titleCount",
                              preset,
                              MIN_TITLE_COUNT,
                              MAX_TITLE_COUNT
                            )
                          }
                          className={`tactile-pill rounded-full border border-ink px-2.5 py-0.5 font-mono text-[11px] font-bold cursor-pointer ${
                            draftSettings.titleCount === preset
                              ? "bg-butter-yellow text-ink"
                              : "bg-white text-ink/75 hover:bg-cream"
                          }`}
                        >
                          {preset} titles
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Number of Hashtags */}
                  <div className="rounded-xl border-[1.5px] border-ink bg-sage-green/45 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <label
                          htmlFor="hashtag-count-slider"
                          className="block text-sm font-extrabold text-ink"
                        >
                          Hashtags
                        </label>
                        <p className="text-xs text-ink/70 font-medium">
                          Choose from {MIN_HASHTAG_COUNT} to{" "}
                          {MAX_HASHTAG_COUNT} discoverable hashtags.
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-ink bg-white px-2 py-1">
                        <button
                          type="button"
                          aria-label="Decrease hashtag count"
                          disabled={
                            draftSettings.hashtagCount <= MIN_HASHTAG_COUNT
                          }
                          onClick={() =>
                            updateCount(
                              "hashtagCount",
                              draftSettings.hashtagCount - 1,
                              MIN_HASHTAG_COUNT,
                              MAX_HASHTAG_COUNT
                            )
                          }
                          className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-cream disabled:opacity-40 cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" strokeWidth={2.5} />
                        </button>
                        <input
                          type="text"
                          inputMode="numeric"
                          aria-label="Custom number of hashtags"
                          value={hashtagInputText}
                          onChange={(e) =>
                            handleNumericTextChange(
                              "hashtagCount",
                              e.target.value,
                              MIN_HASHTAG_COUNT,
                              MAX_HASHTAG_COUNT
                            )
                          }
                          onBlur={() =>
                            commitNumericInput(
                              "hashtagCount",
                              MIN_HASHTAG_COUNT,
                              MAX_HASHTAG_COUNT
                            )
                          }
                          className="studio-input w-12 rounded-md border border-ink/20 bg-cream/60 py-0.5 text-center font-mono text-base sm:text-sm font-bold text-ink transition-colors focus:bg-butter-yellow focus:outline-none"
                        />
                        <button
                          type="button"
                          aria-label="Increase hashtag count"
                          disabled={
                            draftSettings.hashtagCount >= MAX_HASHTAG_COUNT
                          }
                          onClick={() =>
                            updateCount(
                              "hashtagCount",
                              draftSettings.hashtagCount + 1,
                              MIN_HASHTAG_COUNT,
                              MAX_HASHTAG_COUNT
                            )
                          }
                          className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-cream disabled:opacity-40 cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
                        </button>
                      </div>
                    </div>

                    <input
                      id="hashtag-count-slider"
                      type="range"
                      min={MIN_HASHTAG_COUNT}
                      max={30}
                      value={Math.min(30, draftSettings.hashtagCount)}
                      onChange={(e) =>
                        updateCount(
                          "hashtagCount",
                          Number(e.target.value),
                          MIN_HASHTAG_COUNT,
                          MAX_HASHTAG_COUNT
                        )
                      }
                      className="mt-3 w-full accent-ink cursor-pointer focus:outline-none"
                    />

                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {HASHTAG_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() =>
                            updateCount(
                              "hashtagCount",
                              preset,
                              MIN_HASHTAG_COUNT,
                              MAX_HASHTAG_COUNT
                            )
                          }
                          className={`tactile-pill rounded-full border border-ink px-2.5 py-0.5 font-mono text-[11px] font-bold cursor-pointer ${
                            draftSettings.hashtagCount === preset
                              ? "bg-butter-yellow text-ink"
                              : "bg-white text-ink/75 hover:bg-cream"
                          }`}
                        >
                          #{preset} tags
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Description Style */}
                  <div className="rounded-xl border-[1.5px] border-ink bg-pastel-blue/45 p-4">
                    <span className="block text-sm font-extrabold text-ink">
                      Description Style
                    </span>
                    <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {DESCRIPTION_STYLE_OPTIONS.map((opt) => {
                        const selected =
                          draftSettings.descriptionStyle === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            aria-pressed={selected}
                            onClick={() =>
                              setDraftSettings((prev) => ({
                                ...prev,
                                descriptionStyle: opt.value,
                              }))
                            }
                            className={`rounded-xl border-[1.5px] border-ink p-2.5 text-left transition-all cursor-pointer ${
                              selected
                                ? "bg-white shadow-[2px_2px_0px_#252321]"
                                : "bg-white/60 hover:bg-white"
                            }`}
                          >
                            <span className="block text-xs font-extrabold text-ink">
                              {opt.label}
                            </span>
                            <span className="block text-[11px] text-ink/70">
                              {opt.hint}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Behavior Toggles */}
                  <div className="rounded-xl border-[1.5px] border-ink bg-white p-4 space-y-3">
                    <label className="flex items-center justify-between gap-3 cursor-pointer">
                      <span>
                        <span className="block text-sm font-bold text-ink">
                          Include subtle Call-to-Action
                        </span>
                        <span className="block text-xs text-ink/65">
                          Add a natural subscribe / comment prompt in
                          descriptions.
                        </span>
                      </span>
                      <input
                        type="checkbox"
                        checked={draftSettings.includeCta}
                        onChange={(e) =>
                          setDraftSettings((prev) => ({
                            ...prev,
                            includeCta: e.target.checked,
                          }))
                        }
                        className="h-5 w-5 accent-ink cursor-pointer"
                      />
                    </label>

                    <label className="flex items-center justify-between gap-3 border-t border-ink/10 pt-3 cursor-pointer">
                      <span>
                        <span className="block text-sm font-bold text-ink">
                          Save to Generation History
                        </span>
                        <span className="block text-xs text-ink/65">
                          Store the latest 10 runs locally in your browser.
                        </span>
                      </span>
                      <input
                        type="checkbox"
                        checked={draftSettings.saveToHistory}
                        onChange={(e) =>
                          setDraftSettings((prev) => ({
                            ...prev,
                            saveToHistory: e.target.checked,
                          }))
                        }
                        className="h-5 w-5 accent-ink cursor-pointer"
                      />
                    </label>

                    <label className="flex items-center justify-between gap-3 border-t border-ink/10 pt-3 cursor-pointer">
                      <span>
                        <span className="block text-sm font-bold text-ink">
                          Auto-scroll to Results
                        </span>
                        <span className="block text-xs text-ink/65">
                          Smoothly scroll down when fresh metadata arrives.
                        </span>
                      </span>
                      <input
                        type="checkbox"
                        checked={draftSettings.autoScrollResults}
                        onChange={(e) =>
                          setDraftSettings((prev) => ({
                            ...prev,
                            autoScrollResults: e.target.checked,
                          }))
                        }
                        className="h-5 w-5 accent-ink cursor-pointer"
                      />
                    </label>
                  </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="tab-ai"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-5"
                    >
                  {serverConfigured && !currentApiConfig && (
                    <div className="flex items-start gap-2.5 rounded-xl border-[1.5px] border-ink bg-sage-green/70 p-3.5 text-xs sm:text-sm text-ink">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        strokeWidth={2.2}
                      />
                      <p className="font-medium leading-snug">
                        A server Gemini key is already active! You can generate
                        right away, or optionally override it below for this
                        browser session.
                      </p>
                    </div>
                  )}

                  {!serverConfigured && !currentApiConfig && (
                    <p className="text-sm leading-relaxed text-ink/80 font-medium">
                      Live AI generation needs a free Google Gemini API key.
                      Your key stays only in this browser session — or you can
                      jump right into a sample demo without a key.
                    </p>
                  )}

                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <label
                        htmlFor="gemini-key-input"
                        className="flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/80"
                      >
                        <KeyRound className="h-3.5 w-3.5" strokeWidth={2} />
                        <span>Gemini API Key</span>
                      </label>
                      <a
                        href="https://aistudio.google.com/apikey"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-ink underline underline-offset-2 hover:text-ink/75"
                      >
                        <span>Get a free key</span>
                        <ExternalLink className="h-3 w-3" strokeWidth={2.2} />
                      </a>
                    </div>

                    <div className="relative">
                      <input
                        ref={keyInputRef}
                        id="gemini-key-input"
                        type={showKey ? "text" : "password"}
                        value={apiKey}
                        onChange={(e) => {
                          setApiKey(e.target.value);
                          if (keyError) setKeyError(null);
                        }}
                        placeholder="AIza..."
                        autoComplete="off"
                        spellCheck={false}
                        className="studio-input-elevated w-full rounded-xl border-[1.5px] border-ink bg-white py-2.5 pl-3.5 pr-11 text-base sm:text-sm font-mono text-ink placeholder:text-ink/55 transition-colors focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowKey((prev) => !prev)}
                        aria-label={showKey ? "Hide API key" : "Show API key"}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink/70 hover:bg-cream hover:text-ink cursor-pointer"
                      >
                        {showKey ? (
                          <EyeOff className="h-4 w-4" strokeWidth={2} />
                        ) : (
                          <Eye className="h-4 w-4" strokeWidth={2} />
                        )}
                      </button>
                    </div>

                    {keyError && (
                      <p className="mt-1.5 text-xs font-semibold text-danger">
                        {keyError}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="gemini-model-select"
                      className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wider text-ink/80"
                    >
                      Gemini Model
                    </label>
                    <select
                      id="gemini-model-select"
                      value={model}
                      onChange={(e) => setModel(e.target.value)}
                      className="studio-input-elevated w-full rounded-xl border-[1.5px] border-ink bg-white px-3.5 py-2.5 text-base sm:text-sm font-semibold text-ink shadow-[2px_2px_0px_#252321] transition-colors cursor-pointer focus:outline-none"
                    >
                      {SUPPORTED_CLIENT_MODELS.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={onPreviewDemo}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border-[1.5px] border-ink bg-pastel-blue px-4 py-2 text-xs font-bold text-ink hover:bg-white transition-colors cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" strokeWidth={2.2} />
                    <span>Skip setup — preview sample output instead</span>
                  </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-t-[1.5px] border-ink/15 bg-cream px-4 py-3.5 sm:px-6 sm:py-4">
                <div className="flex flex-wrap items-center gap-2">
                  {activeTab === "output" ? (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="tactile-pill inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-white px-3.5 py-2 text-xs font-bold text-ink hover:bg-cream cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.2} />
                      <span>Reset defaults</span>
                    </button>
                  ) : (
                    currentApiConfig && (
                      <button
                        type="button"
                        onClick={onClearApiConfig}
                        className="tactile-pill inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-soft-pink px-3.5 py-2 text-xs font-bold text-ink hover:bg-white cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={2.2} />
                        <span>Remove key</span>
                      </button>
                    )
                  )}
                </div>

                <button
                  type="submit"
                  className="zine-btn rounded-full bg-butter-yellow px-6 py-2.5 text-sm font-extrabold text-ink cursor-pointer"
                >
                  Save Settings ✦
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
