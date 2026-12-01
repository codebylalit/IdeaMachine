"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Clapperboard,
  Eye,
  Globe,
  KeyRound,
  Music2,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react";
import {
  CREATIVE_TONES,
  IDEA_PLACEHOLDERS,
  LANGUAGE_OPTIONS,
  MAX_IDEA_LENGTH,
} from "@/lib/constants";
import { TACTILE_HOVER, TACTILE_SUBTLE_TAP, TACTILE_TAP } from "@/lib/motion";
import type {
  ApiErrorCode,
  ContentType,
  CreativeTone,
  LanguageOption,
} from "@/types/idea";

interface IdeaGeneratorProps {
  idea: string;
  contentType: ContentType;
  tone: CreativeTone;
  language: LanguageOption;
  isGenerating: boolean;
  hasSavedResults?: boolean;
  hasAiConnected: boolean;
  activeModelLabel?: string | null;
  titleCount: number;
  hashtagCount: number;
  error: { message: string; retryable: boolean; code?: ApiErrorCode } | null;
  onIdeaChange: (value: string) => void;
  onContentTypeChange: (value: ContentType) => void;
  onToneChange: (value: CreativeTone) => void;
  onLanguageChange: (value: LanguageOption) => void;
  onSubmit: () => void;
  onRetry: () => void;
  onViewResults?: () => void;
  onTryDemo?: () => void;
  onOpenApiModal?: () => void;
  onOpenSettings?: () => void;
  textareaRef?: React.RefObject<HTMLTextAreaElement | null>;
}

export function IdeaGenerator({
  idea,
  contentType,
  tone,
  language,
  isGenerating,
  hasSavedResults = false,
  hasAiConnected,
  activeModelLabel,
  titleCount,
  hashtagCount,
  error,
  onIdeaChange,
  onContentTypeChange,
  onToneChange,
  onLanguageChange,
  onSubmit,
  onRetry,
  onViewResults,
  onTryDemo,
  onOpenApiModal,
  onOpenSettings,
  textareaRef,
}: IdeaGeneratorProps) {
  const isEmpty = idea.trim().length === 0;
  const charCount = idea.length;
  const isNearLimit = charCount >= 900;

  function handleFormSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isEmpty && !isGenerating) {
      onSubmit();
    }
  }

  return (
    <div aria-labelledby="generator-heading" className="mx-auto max-w-3xl">
      {/* Editorial Heading */}
      <div className="mb-8 text-center">
        {hasSavedResults && onViewResults && (
          <div className="mb-4 flex justify-center">
            <motion.button
              type="button"
              whileHover={TACTILE_HOVER}
              whileTap={TACTILE_TAP}
              onClick={onViewResults}
              className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-pastel-blue px-4 py-1.5 text-xs font-bold text-ink shadow-[2px_2px_0px_#252321] hover:bg-butter-yellow transition-colors cursor-pointer"
            >
              <span>View latest results</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
            </motion.button>
          </div>
        )}
        <h2
          id="generator-heading"
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-ink"
        >
          What&apos;s your next{" "}
          <span className="font-serif italic font-semibold">big idea?</span>
        </h2>
        <p className="mt-3 text-base sm:text-lg text-ink/75 font-medium">
          Give us a little context. We&apos;ll take it from here.
        </p>
      </div>

      {/* Main Editorial Studio Card */}
      <form
        onSubmit={handleFormSubmit}
        noValidate
        className="rounded-2xl bg-white p-4 sm:p-8 zine-card"
      >
          {/* 1. Content Type */}
          <fieldset className="mb-6">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <legend className="font-mono text-xs font-bold uppercase tracking-wider text-ink/80">
                Content Type
              </legend>
              {onOpenApiModal && (
                <motion.button
                  type="button"
                  whileHover={TACTILE_HOVER}
                  whileTap={TACTILE_TAP}
                  onClick={onOpenApiModal}
                  className={`inline-flex items-center gap-1.5 rounded-full border border-ink px-3 py-1 font-mono text-[11px] font-bold text-ink transition-colors cursor-pointer ${
                    hasAiConnected
                      ? "bg-sage-green/80 hover:bg-sage-green"
                      : "bg-butter-yellow hover:bg-soft-pink"
                  }`}
                >
                  <KeyRound className="h-3 w-3" strokeWidth={2.2} />
                  <span>
                    {hasAiConnected
                      ? activeModelLabel
                        ? `Gemini ready (${activeModelLabel})`
                        : "Studio AI connected"
                      : "Connect Gemini key"}
                  </span>
                </motion.button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
              {(
                [
                  {
                    value: "music" as const,
                    label: "Music",
                    sublabel: "Song, single, album, beat",
                    icon: Music2,
                    activeBg: "bg-soft-pink",
                  },
                  {
                    value: "film" as const,
                    label: "Film",
                    sublabel: "Short film, trailer, reel",
                    icon: Clapperboard,
                    activeBg: "bg-pastel-blue",
                  },
                ] as const
              ).map((option) => {
                const Icon = option.icon;
                const isSelected = contentType === option.value;
                return (
                  <motion.button
                    key={option.value}
                    type="button"
                    aria-pressed={isSelected}
                    disabled={isGenerating}
                    whileHover={isGenerating ? undefined : TACTILE_HOVER}
                    whileTap={isGenerating ? undefined : TACTILE_SUBTLE_TAP}
                    onClick={() => onContentTypeChange(option.value)}
                    className={`group relative flex items-center gap-3 rounded-xl border-[1.5px] border-ink p-3.5 sm:p-4 text-left transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${
                      isSelected
                        ? `${option.activeBg} shadow-[3px_3px_0px_#252321]`
                        : "bg-cream/60 hover:bg-cream"
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border-[1.5px] border-ink ${
                        isSelected ? "bg-white" : "bg-white/80"
                      }`}
                    >
                      <Icon className="h-5 w-5 text-ink" strokeWidth={2} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm sm:text-base font-extrabold text-ink">
                        {option.label}
                      </span>
                      <span className="hidden sm:block text-xs text-ink/70 truncate">
                        {option.sublabel}
                      </span>
                    </span>
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-ink bg-white text-ink"
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </fieldset>

          {/* 2. Your Idea */}
          <div className="mb-6">
            <div className="mb-2 flex items-baseline justify-between gap-2">
              <label
                htmlFor="idea-textarea"
                className="font-mono text-xs font-bold uppercase tracking-wider text-ink/80"
              >
                Your Idea
              </label>
              <span
                aria-live="polite"
                className={`font-mono text-xs font-semibold ${
                  isNearLimit ? "text-danger" : "text-ink/65"
                }`}
              >
                {charCount.toLocaleString()} / {MAX_IDEA_LENGTH.toLocaleString()}
              </span>
            </div>
            <textarea
              ref={textareaRef}
              id="idea-textarea"
              name="idea"
              rows={4}
              maxLength={MAX_IDEA_LENGTH}
              value={idea}
              disabled={isGenerating}
              onChange={(e) => onIdeaChange(e.target.value)}
              placeholder={IDEA_PLACEHOLDERS[contentType]}
              className="studio-input w-full resize-y rounded-xl border-[1.5px] border-ink bg-cream/40 px-4 py-3.5 text-base leading-relaxed text-ink placeholder:text-ink/55 transition-colors focus:bg-white focus:outline-none disabled:cursor-not-allowed disabled:opacity-70 min-h-[128px]"
            />
          </div>

          {/* 3. Creative Tone & 4. Language */}
          <div className="mb-7 grid grid-cols-1 gap-6 md:grid-cols-[1fr_200px]">
            <fieldset>
              <legend className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-wider text-ink/80">
                Creative Tone
              </legend>
              <div className="flex flex-wrap gap-2">
                {CREATIVE_TONES.map((item) => {
                  const isSelected = tone === item;
                  return (
                    <motion.button
                      key={item}
                      type="button"
                      aria-pressed={isSelected}
                      disabled={isGenerating}
                      whileHover={isGenerating ? undefined : TACTILE_HOVER}
                      whileTap={isGenerating ? undefined : TACTILE_TAP}
                      onClick={() => onToneChange(item)}
                      className={`rounded-full border-[1.5px] border-ink px-3.5 py-2 sm:py-1.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${
                        isSelected
                          ? "bg-sage-green text-ink shadow-[2px_2px_0px_#252321]"
                          : "bg-white text-ink/85 hover:bg-cream"
                      }`}
                    >
                      {item}
                    </motion.button>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="language-select"
                className="mb-2.5 flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/80"
              >
                <Globe className="h-3.5 w-3.5" strokeWidth={2} />
                <span>Language</span>
              </label>
              <select
                id="language-select"
                name="language"
                value={language}
                disabled={isGenerating}
                onChange={(e) => onLanguageChange(e.target.value as LanguageOption)}
                className="studio-input w-full rounded-xl border-[1.5px] border-ink bg-white px-3.5 py-2.5 text-base sm:text-sm font-semibold text-ink shadow-[2px_2px_0px_#252321] transition-colors cursor-pointer focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
              >
                {LANGUAGE_OPTIONS.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Inline Friendly Zine Alert */}
          {error && (
            <div
              role="alert"
              className={`mb-6 rounded-2xl border-[1.5px] border-ink p-4 sm:p-5 text-sm text-ink shadow-[3px_3px_0px_#252321] ${
                error.code === "MISSING_API_KEY"
                  ? "bg-pastel-blue/75"
                  : "bg-soft-pink/75"
              }`}
            >
              <div className="flex flex-col gap-3.5 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-ink bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
                    {error.code === "MISSING_API_KEY" ? (
                      <KeyRound className="h-3 w-3" strokeWidth={2.2} />
                    ) : (
                      <AlertCircle className="h-3 w-3" strokeWidth={2.2} />
                    )}
                    <span>
                      {error.code === "MISSING_API_KEY"
                        ? "Studio AI Setup"
                        : "Studio Hiccup"}
                    </span>
                  </span>
                  <p className="font-bold leading-snug text-ink">
                    {error.message}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0 sm:pt-1">
                  {onOpenApiModal && !isGenerating && (
                    <button
                      type="button"
                      onClick={onOpenApiModal}
                      className="tactile-pill inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border-[1.5px] border-ink bg-white px-3.5 py-1.5 text-xs font-bold text-ink shadow-[2px_2px_0px_#252321] hover:bg-butter-yellow cursor-pointer"
                    >
                      <KeyRound className="h-3.5 w-3.5" strokeWidth={2.2} />
                      <span>
                        {error.code === "MISSING_API_KEY"
                          ? "Update Gemini Key"
                          : "AI Settings"}
                      </span>
                    </button>
                  )}

                  {error.retryable && !isGenerating && (
                    <button
                      type="button"
                      onClick={onRetry}
                      className="tactile-pill inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border-[1.5px] border-ink bg-white px-3.5 py-1.5 text-xs font-bold text-ink shadow-[2px_2px_0px_#252321] hover:bg-butter-yellow cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.2} />
                      <span>Try again</span>
                    </button>
                  )}

                  {onTryDemo && error.code !== "VALIDATION_ERROR" && !isGenerating && (
                    <button
                      type="button"
                      onClick={onTryDemo}
                      className="tactile-pill inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border-[1.5px] border-ink bg-butter-yellow px-3.5 py-1.5 text-xs font-bold text-ink shadow-[2px_2px_0px_#252321] hover:bg-white cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" strokeWidth={2.2} />
                      <span>Preview sample output</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 5. Generate Button */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink/70 font-medium">
              <span>
                Generates {titleCount} title{titleCount === 1 ? "" : "s"}, 1
                description &amp; {hashtagCount} hashtags.
              </span>
              {onOpenSettings && (
                <motion.button
                  type="button"
                  whileHover={TACTILE_HOVER}
                  whileTap={TACTILE_TAP}
                  onClick={onOpenSettings}
                  className="inline-flex items-center gap-1 rounded-full border border-ink bg-cream px-2.5 py-0.5 font-mono text-[11px] font-bold text-ink hover:bg-butter-yellow transition-colors cursor-pointer"
                >
                  <SlidersHorizontal className="h-3 w-3" strokeWidth={2.2} />
                  <span>Customize</span>
                </motion.button>
              )}
            </div>
            <motion.button
              type="submit"
              disabled={isEmpty || isGenerating}
              whileHover={!isEmpty && !isGenerating ? TACTILE_HOVER : undefined}
              whileTap={!isEmpty && !isGenerating ? TACTILE_TAP : undefined}
              className="zine-btn inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-butter-yellow px-7 py-3.5 text-base font-extrabold text-ink cursor-pointer"
            >
              <span>
                {isGenerating ? "Working the machine..." : "Make some magic ✦"}
              </span>
            </motion.button>
          </div>
      </form>
    </div>
  );
}
