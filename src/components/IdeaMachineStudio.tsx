"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  clearClientApiConfig,
  getClientApiSnapshot,
  getServerApiSnapshot,
  saveClientApiConfig,
  subscribeClientApiConfig,
  type ClientApiConfig,
} from "@/lib/client-key";
import { DEFAULT_LANGUAGE, EXAMPLE_PROMPTS } from "@/lib/constants";
import {
  buildDownloadFilename,
  copyToClipboard,
  downloadTextFile,
  formatYouTubeExport,
} from "@/lib/export";
import {
  getDemoOutputByExampleId,
  getDemoOutputForContentType,
} from "@/lib/mock-examples";
import {
  clearSessionDraft,
  getDraftSnapshot,
  getServerDraftSnapshot,
  subscribeSessionDraft,
  updateSessionDraft,
} from "@/lib/session-draft";
import {
  getServerSettingsSnapshot,
  getSettingsSnapshot,
  resetStudioSettings,
  saveStudioSettings,
  subscribeStudioSettings,
} from "@/lib/settings";
import {
  getServerThemeSnapshot,
  getThemeSnapshot,
  subscribeTheme,
  toggleThemeMode,
} from "@/lib/theme";
import {
  addHistoryEntry,
  clearHistoryEntries,
  getHistorySnapshot,
  getServerHistorySnapshot,
  removeHistoryEntry,
  subscribeHistory,
} from "@/lib/storage";
import { validateGenerateInput } from "@/lib/validation";
import type {
  ApiErrorCode,
  ApiErrorResponse,
  ContentType,
  CreativeTone,
  ExamplePrompt,
  GeneratedMetadata,
  HistoryEntry,
  LanguageOption,
  StudioSettings,
} from "@/types/idea";
import { ExamplePrompts } from "@/components/ExamplePrompts";
import { Footer } from "@/components/Footer";
import { GeneratedResults } from "@/components/GeneratedResults";
import { Hero } from "@/components/Hero";
import { HistoryDrawer } from "@/components/HistoryDrawer";
import { HowItWorks } from "@/components/HowItWorks";
import { IdeaGenerator } from "@/components/IdeaGenerator";
import { LoadingState } from "@/components/LoadingState";
import { Marquee } from "@/components/Marquee";
import { Navbar } from "@/components/Navbar";
import {
  StudioSettingsModal,
  type SettingsTab,
} from "@/components/StudioSettingsModal";
import { Toast, type ToastMessage } from "@/components/Toast";

export function IdeaMachineStudio() {
  const draft = useSyncExternalStore(
    subscribeSessionDraft,
    getDraftSnapshot,
    getServerDraftSnapshot
  );
  const history = useSyncExternalStore(
    subscribeHistory,
    getHistorySnapshot,
    getServerHistorySnapshot
  );
  const clientApiConfig = useSyncExternalStore(
    subscribeClientApiConfig,
    getClientApiSnapshot,
    getServerApiSnapshot
  );
  const studioSettings = useSyncExternalStore(
    subscribeStudioSettings,
    getSettingsSnapshot,
    getServerSettingsSnapshot
  );
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const [isGenerating, setIsGenerating] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState<1 | -1>(1);
  const [copiedAll, setCopiedAll] = useState(false);
  const [error, setError] = useState<{
    message: string;
    retryable: boolean;
    code?: ApiErrorCode;
  } | null>(null);

  const [serverConfigured, setServerConfigured] = useState(false);
  const [statusChecked, setStatusChecked] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState<SettingsTab>("output");
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const prefersReducedMotion = useReducedMotion();
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const stageRef = useRef<HTMLElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const cancelledByUserRef = useRef(false);

  useEffect(() => {
    let active = true;
    fetch("/api/status")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { configured?: boolean } | null) => {
        if (active && data && typeof data.configured === "boolean") {
          setServerConfigured(data.configured);
        }
      })
      .catch(() => {
        // Ignore status probe failures gracefully
      })
      .finally(() => {
        if (active) setStatusChecked(true);
      });

    return () => {
      active = false;
      abortControllerRef.current?.abort();
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isGenerating) return;
    function handleBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isGenerating]);

  const handleToggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      toggleThemeMode(origin);
    },
    []
  );

  const hasAiConnected = Boolean(serverConfigured || clientApiConfig?.apiKey);

  const showToast = useCallback(
    (text: string, toneVariant: "success" | "error" = "success") => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ id: Date.now(), text, tone: toneVariant });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 2600);
    },
    []
  );

  const scrollToElement = useCallback((el: HTMLElement | null) => {
    if (!el) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    el.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
  }, []);

  const openSettingsModal = useCallback((tab: SettingsTab) => {
    setSettingsTab(tab);
    setIsSettingsOpen(true);
  }, []);

  const applyGeneratedOutput = useCallback(
    (
      output: GeneratedMetadata,
      extra?: Partial<{
        idea: string;
        contentType: ContentType;
        tone: CreativeTone;
        language: LanguageOption;
      }>
    ) => {
      setCopiedAll(false);
      updateSessionDraft((prev) => ({
        ...prev,
        ...extra,
        results: output,
        studioView: "results",
        selectedTitleIndex: 0,
        editedDescription: output.description,
        activeHashtags: [...output.hashtags],
      }));
    },
    []
  );

  const handleCancelGeneration = useCallback(() => {
    if (!isGenerating) return;
    cancelledByUserRef.current = true;
    abortControllerRef.current?.abort();
  }, [isGenerating]);

  const handleGenerate = useCallback(async () => {
    if (isGenerating) return;

    const validation = validateGenerateInput({
      idea: draft.idea,
      contentType: draft.contentType,
      tone: draft.tone,
      language: draft.language,
      titleCount: studioSettings.titleCount,
      hashtagCount: studioSettings.hashtagCount,
      descriptionStyle: studioSettings.descriptionStyle,
      includeCta: studioSettings.includeCta,
    });

    if (!validation.ok) {
      setError({
        message: validation.error,
        retryable: false,
        code: "VALIDATION_ERROR",
      });
      return;
    }

    if (statusChecked && !serverConfigured && !clientApiConfig?.apiKey) {
      setError(null);
      openSettingsModal("ai");
      return;
    }

    setError(null);
    setSwipeDirection(1);
    setIsGenerating(true);
    cancelledByUserRef.current = false;

    const controller = new AbortController();
    abortControllerRef.current = controller;
    const timeoutId = window.setTimeout(() => controller.abort(), 30_000);

    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (clientApiConfig?.apiKey) {
        headers["x-gemini-api-key"] = clientApiConfig.apiKey;
        headers["x-gemini-model"] = clientApiConfig.model;
      }

      const response = await fetch("/api/generate", {
        method: "POST",
        headers,
        body: JSON.stringify(validation.data),
        signal: controller.signal,
      });

      const data: unknown = await response.json().catch(() => null);

      if (!response.ok) {
        const apiError = data as ApiErrorResponse | null;
        setSwipeDirection(-1);
        updateSessionDraft((prev) => ({ ...prev, studioView: "form" }));
        setError({
          message:
            apiError?.error ||
            "Studio AI ran into a temporary hiccup. Try again or preview a sample output.",
          retryable: apiError?.retryable ?? true,
          code: apiError?.code ?? "GENERATION_FAILED",
        });
        return;
      }

      const metadata = data as GeneratedMetadata;
      setSwipeDirection(1);
      applyGeneratedOutput(metadata);
      if (studioSettings.saveToHistory) {
        addHistoryEntry(history, validation.data, metadata);
      }

      if (studioSettings.autoScrollResults) {
        window.requestAnimationFrame(() => {
          scrollToElement(stageRef.current);
        });
      }
    } catch (err) {
      const isAbort = err instanceof Error && err.name === "AbortError";
      setSwipeDirection(-1);
      updateSessionDraft((prev) => ({ ...prev, studioView: "form" }));

      if (isAbort && cancelledByUserRef.current) {
        showToast("Generation cancelled — tweak your idea anytime.", "success");
      } else {
        setError({
          message: isAbort
            ? "Studio AI took a bit too long to respond. Give it another try, or preview a sample demo."
            : "Couldn't reach the studio server right now. Check your connection, or preview a sample demo.",
          retryable: true,
          code: isAbort ? "TIMEOUT" : "GENERATION_FAILED",
        });
      }
    } finally {
      window.clearTimeout(timeoutId);
      abortControllerRef.current = null;
      cancelledByUserRef.current = false;
      setIsGenerating(false);
    }
  }, [
    applyGeneratedOutput,
    clientApiConfig,
    draft.contentType,
    draft.idea,
    draft.language,
    draft.tone,
    history,
    isGenerating,
    openSettingsModal,
    scrollToElement,
    serverConfigured,
    showToast,
    statusChecked,
    studioSettings,
  ]);

  const handleSelectExample = useCallback(
    (example: ExamplePrompt) => {
      if (isGenerating) return;
      setError(null);
      setSwipeDirection(-1);
      updateSessionDraft((prev) => ({
        ...prev,
        contentType: example.contentType,
        tone: example.tone,
        idea: `${example.title} — ${example.description}`,
        studioView: "form",
      }));
      scrollToElement(stageRef.current);
      window.setTimeout(() => {
        textareaRef.current?.focus();
      }, 280);
    },
    [isGenerating, scrollToElement]
  );

  const handlePreviewDemo = useCallback(
    (example: ExamplePrompt) => {
      if (isGenerating) return;
      const demo = getDemoOutputByExampleId(example.id, studioSettings);
      if (!demo) return;

      const requestSnapshot = {
        idea: `${example.title} — ${example.description}`,
        contentType: example.contentType,
        tone: example.tone,
        language: DEFAULT_LANGUAGE,
        titleCount: studioSettings.titleCount,
        hashtagCount: studioSettings.hashtagCount,
        descriptionStyle: studioSettings.descriptionStyle,
        includeCta: studioSettings.includeCta,
      };

      setError(null);
      setSwipeDirection(1);
      applyGeneratedOutput(demo.metadata, {
        idea: requestSnapshot.idea,
        contentType: example.contentType,
        tone: example.tone,
        language: DEFAULT_LANGUAGE,
      });
      if (studioSettings.saveToHistory) {
        addHistoryEntry(history, requestSnapshot, demo.metadata);
      }
      showToast("Loaded sample preview (no API key needed).", "success");

      if (studioSettings.autoScrollResults) {
        window.requestAnimationFrame(() => {
          scrollToElement(stageRef.current);
        });
      }
    },
    [
      applyGeneratedOutput,
      history,
      isGenerating,
      scrollToElement,
      showToast,
      studioSettings,
    ]
  );

  const handleTryDemoFromError = useCallback(() => {
    const demo = getDemoOutputForContentType(draft.contentType, studioSettings);
    const matchingExample =
      EXAMPLE_PROMPTS.find((item) => item.id === demo.exampleId) ??
      EXAMPLE_PROMPTS[0];
    setIsSettingsOpen(false);
    if (matchingExample) {
      handlePreviewDemo(matchingExample);
    }
  }, [draft.contentType, handlePreviewDemo, studioSettings]);

  const handleSaveSettings = useCallback(
    (nextSettings: StudioSettings) => {
      saveStudioSettings(nextSettings);
      showToast(
        `Saved: ${nextSettings.titleCount} titles & ${nextSettings.hashtagCount} hashtags.`,
        "success"
      );
    },
    [showToast]
  );

  const handleResetSettings = useCallback(() => {
    resetStudioSettings();
    showToast("Restored default studio settings.", "success");
  }, [showToast]);

  const handleSaveApiConfig = useCallback(
    (config: ClientApiConfig) => {
      saveClientApiConfig(config);
      setError(null);
      showToast(`Connected ${config.model} for this session.`, "success");
    },
    [showToast]
  );

  const handleClearApiConfig = useCallback(() => {
    clearClientApiConfig();
    setIsSettingsOpen(false);
    showToast("Removed session Gemini API key.", "success");
  }, [showToast]);

  const handleCopy = useCallback(
    async (text: string, successLabel: string): Promise<boolean> => {
      const ok = await copyToClipboard(text);
      if (ok) {
        showToast(successLabel, "success");
      } else {
        showToast(
          "Clipboard access was blocked. You can still select and copy manually.",
          "error"
        );
      }
      return ok;
    },
    [showToast]
  );

  const handleCopyTitle = useCallback(
    (title: string, index: number) =>
      handleCopy(title, `Title #${index + 1} copied to clipboard!`),
    [handleCopy]
  );

  const handleCopyDescription = useCallback(
    (desc: string) => handleCopy(desc, "Description copied to clipboard!"),
    [handleCopy]
  );

  const handleCopyAllHashtags = useCallback(
    (tags: string[]) =>
      handleCopy(tags.join(" "), `${tags.length} hashtags copied to clipboard!`),
    [handleCopy]
  );

  const handleCopyEverything = useCallback(async () => {
    if (!draft.results) return;
    const selectedTitle =
      draft.results.titles[draft.selectedTitleIndex] ??
      draft.results.titles[0] ??
      "";
    const formatted = formatYouTubeExport({
      selectedTitle,
      description: draft.editedDescription,
      hashtags: draft.activeHashtags,
    });
    const ok = await handleCopy(
      formatted,
      "Full YouTube package copied to clipboard!"
    );
    if (ok) {
      setCopiedAll(true);
      window.setTimeout(() => setCopiedAll(false), 2000);
    }
  }, [
    draft.activeHashtags,
    draft.editedDescription,
    draft.results,
    draft.selectedTitleIndex,
    handleCopy,
  ]);

  const handleDownloadTxt = useCallback(() => {
    if (!draft.results) return;
    const selectedTitle =
      draft.results.titles[draft.selectedTitleIndex] ??
      draft.results.titles[0] ??
      "";
    const formatted = formatYouTubeExport({
      selectedTitle,
      description: draft.editedDescription,
      hashtags: draft.activeHashtags,
    });
    downloadTextFile(buildDownloadFilename(selectedTitle), formatted);
    showToast("Downloaded YouTube metadata as TXT.", "success");
  }, [
    draft.activeHashtags,
    draft.editedDescription,
    draft.results,
    draft.selectedTitleIndex,
    showToast,
  ]);

  const handleRemoveHashtag = useCallback((indexToRemove: number) => {
    updateSessionDraft((prev) => ({
      ...prev,
      activeHashtags: prev.activeHashtags.filter(
        (_, idx) => idx !== indexToRemove
      ),
    }));
  }, []);

  const handleViewResults = useCallback(() => {
    if (!draft.results) return;
    setSwipeDirection(1);
    updateSessionDraft((prev) => ({ ...prev, studioView: "results" }));
    window.requestAnimationFrame(() => {
      scrollToElement(stageRef.current);
    });
  }, [draft.results, scrollToElement]);

  const handleStartNew = useCallback(() => {
    setError(null);
    setCopiedAll(false);
    setSwipeDirection(-1);
    clearSessionDraft();
    scrollToElement(stageRef.current);
    window.setTimeout(() => {
      textareaRef.current?.focus();
    }, 280);
  }, [scrollToElement]);

  const handleReopenHistoryEntry = useCallback(
    (entry: HistoryEntry) => {
      setError(null);
      setSwipeDirection(1);
      applyGeneratedOutput(entry.output, {
        idea: entry.input.idea,
        contentType: entry.input.contentType,
        tone: entry.input.tone,
        language: entry.input.language,
      });
      setIsHistoryOpen(false);
      window.requestAnimationFrame(() => {
        scrollToElement(stageRef.current);
      });
    },
    [applyGeneratedOutput, scrollToElement]
  );

  const handleDeleteHistoryEntry = useCallback(
    (id: string) => {
      removeHistoryEntry(history, id);
      showToast("Removed item from history.", "success");
    },
    [history, showToast]
  );

  const handleClearHistory = useCallback(() => {
    clearHistoryEntries();
    showToast("Cleared generation history.", "success");
  }, [showToast]);

  return (
    <div className="flex min-h-[100dvh] flex-col bg-cream text-ink">
      <Navbar
        historyCount={history.length}
        hasAiConnected={hasAiConnected}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenSettings={() => openSettingsModal("output")}
        onOpenApiModal={() => openSettingsModal("ai")}
      />

      <main className="flex-1">
        <Hero
          onQuickSelectMode={(mode) => {
            updateSessionDraft((prev) => ({
              ...prev,
              contentType: mode,
              studioView: "form",
            }));
            setSwipeDirection(-1);
            showToast(
              mode === "film"
                ? "Switched studio mode to Film!"
                : "Switched studio mode to Music!",
              "success"
            );
          }}
        />
        <Marquee />

        <section
          ref={stageRef}
          id="generator"
          className="relative overflow-x-clip bg-cream py-12 sm:py-16 px-4 sm:px-6 lg:px-8"
        >
          <AnimatePresence mode="wait" custom={swipeDirection}>
            {isGenerating ? (
              <motion.div
                key="loading"
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: 40 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: -40 }
                }
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <LoadingState onCancel={handleCancelGeneration} />
              </motion.div>
            ) : draft.studioView === "results" && draft.results ? (
              <motion.div
                key="results"
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: swipeDirection * 48 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: swipeDirection * -48 }
                }
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <GeneratedResults
                  titles={draft.results.titles}
                  selectedTitleIndex={draft.selectedTitleIndex}
                  description={draft.editedDescription}
                  hashtags={draft.activeHashtags}
                  copiedAll={copiedAll}
                  isGenerating={isGenerating}
                  onSelectTitle={(idx) =>
                    updateSessionDraft((prev) => ({
                      ...prev,
                      selectedTitleIndex: idx,
                    }))
                  }
                  onDescriptionChange={(val) =>
                    updateSessionDraft((prev) => ({
                      ...prev,
                      editedDescription: val,
                    }))
                  }
                  onRemoveHashtag={handleRemoveHashtag}
                  onCopyTitle={handleCopyTitle}
                  onCopyDescription={handleCopyDescription}
                  onCopyAllHashtags={handleCopyAllHashtags}
                  onCopyEverything={handleCopyEverything}
                  onDownloadTxt={handleDownloadTxt}
                  onRegenerate={handleGenerate}
                  onStartNew={handleStartNew}
                />
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: swipeDirection * 48 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: swipeDirection * -48 }
                }
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <IdeaGenerator
                  idea={draft.idea}
                  contentType={draft.contentType}
                  tone={draft.tone}
                  language={draft.language}
                  isGenerating={isGenerating}
                  hasSavedResults={Boolean(draft.results)}
                  hasAiConnected={hasAiConnected}
                  activeModelLabel={clientApiConfig?.model ?? null}
                  titleCount={studioSettings.titleCount}
                  hashtagCount={studioSettings.hashtagCount}
                  error={error}
                  onIdeaChange={(val) => {
                    updateSessionDraft((prev) => ({ ...prev, idea: val }));
                    if (error) setError(null);
                  }}
                  onContentTypeChange={(val) =>
                    updateSessionDraft((prev) => ({
                      ...prev,
                      contentType: val,
                    }))
                  }
                  onToneChange={(val) =>
                    updateSessionDraft((prev) => ({ ...prev, tone: val }))
                  }
                  onLanguageChange={(val) =>
                    updateSessionDraft((prev) => ({
                      ...prev,
                      language: val,
                    }))
                  }
                  onSubmit={handleGenerate}
                  onRetry={handleGenerate}
                  onViewResults={handleViewResults}
                  onTryDemo={handleTryDemoFromError}
                  onOpenApiModal={() => openSettingsModal("ai")}
                  onOpenSettings={() => openSettingsModal("output")}
                  textareaRef={textareaRef}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        <ExamplePrompts
          onSelectExample={handleSelectExample}
          onPreviewDemo={handlePreviewDemo}
          disabled={isGenerating}
        />

        <HowItWorks />
      </main>

      <Footer />

      <HistoryDrawer
        isOpen={isHistoryOpen}
        entries={history}
        onClose={() => setIsHistoryOpen(false)}
        onSelectEntry={handleReopenHistoryEntry}
        onDeleteEntry={handleDeleteHistoryEntry}
        onClearHistory={handleClearHistory}
      />

      <StudioSettingsModal
        isOpen={isSettingsOpen}
        initialTab={settingsTab}
        theme={theme}
        serverConfigured={serverConfigured}
        currentSettings={studioSettings}
        currentApiConfig={clientApiConfig}
        onClose={() => setIsSettingsOpen(false)}
        onSaveSettings={handleSaveSettings}
        onResetSettings={handleResetSettings}
        onSaveApiConfig={handleSaveApiConfig}
        onClearApiConfig={handleClearApiConfig}
        onPreviewDemo={handleTryDemoFromError}
      />

      <Toast toast={toast} />
    </div>
  );
}
