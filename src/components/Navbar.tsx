"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { History, Moon, SlidersHorizontal, Sparkles, Sun } from "lucide-react";
import { TACTILE_HOVER, TACTILE_TAP } from "@/lib/motion";
import type { ThemeMode } from "@/lib/theme";

interface NavbarProps {
  historyCount: number;
  hasAiConnected: boolean;
  theme: ThemeMode;
  onToggleTheme: (origin?: { x: number; y: number }) => void;
  onOpenHistory: () => void;
  onOpenSettings: () => void;
  onOpenApiModal: () => void;
}

export function IdeaMachineLogo({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`inline-flex items-baseline text-lg sm:text-2xl tracking-tight select-none ${light ? "text-white" : "text-ink"
        }`}
    >
      <span className="font-extrabold">hook</span>
      <span
        className="ml-1 sm:ml-1.5 mr-[2px] sm:mr-[3px] inline-flex h-[22px] sm:h-[27px] items-center justify-center rounded-md border-[1.5px] border-[#252321] bg-[#FFF0A6] px-1.5 pb-[2px] font-mono text-base sm:text-[21px] font-bold leading-none text-[#252321] shadow-[2px_2px_0px_#252321] -rotate-2"
      >
        c
      </span>
      <span className="font-serif italic font-semibold">raft</span>
      <span className="font-extrabold text-[#F5CFDB] drop-shadow-[1px_1px_0px_#252321]">
        .
      </span>
    </span>
  );
}

export function Navbar({
  historyCount,
  hasAiConnected,
  theme,
  onToggleTheme,
  onOpenHistory,
  onOpenSettings,
  onOpenApiModal,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b-[1.5px] border-ink/15 bg-cream/95 backdrop-blur-xs">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-15 sm:h-16 max-w-6xl items-center justify-between px-3 sm:px-6 lg:px-8"
      >
        <a
          href="#"
          className="inline-flex items-center rounded-md py-1 focus-visible:outline-offset-4"
          aria-label="HookCraft home"
        >
          <IdeaMachineLogo />
        </a>

        <div className="flex items-center gap-1.5 sm:gap-4">
          <a
            href="#how-it-works"
            className="hidden sm:inline-flex items-center text-sm font-semibold text-ink/85 hover:text-ink underline-offset-4 hover:underline transition-colors"
          >
            How it works
          </a>

          <motion.button
            type="button"
            whileHover={TACTILE_HOVER}
            whileTap={TACTILE_TAP}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              onToggleTheme({
                x: rect.left + rect.width / 2,
                y: rect.top + rect.height / 2,
              });
            }}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            title={theme === "dark" ? "Light mode" : "Dark mode"}
            className="inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border-[1.5px] border-ink bg-white text-ink shadow-[2px_2px_0px_#252321] cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ opacity: 0, rotate: -45, scale: 0.6 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.6 }}
                transition={{ duration: 0.2 }}
                className="inline-flex items-center justify-center"
              >
                {theme === "dark" ? (
                  <Sun className="h-3.5 w-3.5" strokeWidth={2.3} />
                ) : (
                  <Moon className="h-3.5 w-3.5" strokeWidth={2.3} />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          <motion.button
            type="button"
            whileHover={TACTILE_HOVER}
            whileTap={TACTILE_TAP}
            onClick={onOpenHistory}
            className="inline-flex h-9 sm:h-auto items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-white px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-semibold text-ink shadow-[2px_2px_0px_#252321] cursor-pointer"
            aria-label={`Open generation history (${historyCount} saved)`}
          >
            <History className="h-3.5 w-3.5" strokeWidth={2.2} />
            <span>History</span>
            {historyCount > 0 && (
              <span className="ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-soft-pink px-1 font-mono text-[10px] font-bold text-ink border border-ink">
                {historyCount}
              </span>
            )}
          </motion.button>

          <motion.button
            type="button"
            whileHover={TACTILE_HOVER}
            whileTap={TACTILE_TAP}
            onClick={onOpenSettings}
            aria-label="Open Studio Settings"
            className="inline-flex h-9 sm:h-auto items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-white px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-semibold text-ink shadow-[2px_2px_0px_#252321] cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={2.2} />
            <span className="hidden sm:inline">Settings</span>
          </motion.button>

          {/* <motion.button
            type="button"
            whileHover={TACTILE_HOVER}
            whileTap={TACTILE_TAP}
            onClick={onOpenApiModal}
            aria-label="Configure Gemini API key and model"
            className={`inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-ink cursor-pointer ${hasAiConnected ? "bg-pastel-blue" : "bg-butter-yellow"
              }`}
          >
            <Sparkles className="h-3 w-3" strokeWidth={2.2} />
            <span className="hidden sm:inline">AI-powered</span>
            <span className="sm:hidden">AI</span>
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full border border-ink ${hasAiConnected ? "bg-sage-green" : "bg-soft-pink"
                }`}
            />
          </motion.button> */}
        </div>
      </nav>
    </header>
  );
}
