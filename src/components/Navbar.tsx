"use client";

import React from "react";
import { motion } from "framer-motion";
import { History, SlidersHorizontal, Sparkles } from "lucide-react";
import { TACTILE_HOVER, TACTILE_TAP } from "@/lib/motion";

interface NavbarProps {
  historyCount: number;
  hasAiConnected: boolean;
  onOpenHistory: () => void;
  onOpenSettings: () => void;
  onOpenApiModal: () => void;
}

export function IdeaMachineLogo({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`inline-flex items-baseline gap-0.5 text-xl sm:text-2xl tracking-tight select-none ${
        light ? "text-white" : "text-ink"
      }`}
    >
      <span className="font-extrabold">idea</span>
      <span className="mx-1 inline-flex items-center justify-center rounded-md border-[1.5px] border-ink bg-butter-yellow px-1.5 py-0.5 font-pixel text-sm sm:text-base text-ink shadow-[2px_2px_0px_#252321]">
        m
      </span>
      <span className="font-serif italic font-semibold">achine</span>
      <span className="font-extrabold text-soft-pink drop-shadow-[1px_1px_0px_#252321]">
        .
      </span>
    </span>
  );
}

export function Navbar({
  historyCount,
  hasAiConnected,
  onOpenHistory,
  onOpenSettings,
  onOpenApiModal,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b-[1.5px] border-ink/15 bg-cream/95 backdrop-blur-xs">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#"
          className="inline-flex items-center rounded-md py-1 focus-visible:outline-offset-4"
          aria-label="Idea Machine home"
        >
          <IdeaMachineLogo />
        </a>

        <div className="flex items-center gap-2 sm:gap-5">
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
            onClick={onOpenHistory}
            className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-white px-3 py-1.5 text-xs sm:text-sm font-semibold text-ink shadow-[2px_2px_0px_#252321] cursor-pointer"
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
            className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-white px-3 py-1.5 text-xs sm:text-sm font-semibold text-ink shadow-[2px_2px_0px_#252321] cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={2.2} />
            <span className="hidden sm:inline">Settings</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={TACTILE_HOVER}
            whileTap={TACTILE_TAP}
            onClick={onOpenApiModal}
            aria-label="Configure Gemini API key and model"
            className={`inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-ink cursor-pointer ${
              hasAiConnected ? "bg-pastel-blue" : "bg-butter-yellow"
            }`}
          >
            <Sparkles className="h-3 w-3" strokeWidth={2.2} />
            <span className="hidden sm:inline">AI-powered</span>
            <span className="sm:hidden">AI</span>
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full border border-ink ${
                hasAiConnected ? "bg-sage-green" : "bg-soft-pink"
              }`}
            />
          </motion.button>
        </div>
      </nav>
    </header>
  );
}
