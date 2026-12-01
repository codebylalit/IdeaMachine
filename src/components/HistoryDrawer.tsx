"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Clapperboard,
  Music2,
  Trash2,
  X,
} from "lucide-react";
import type { HistoryEntry } from "@/types/idea";

interface HistoryDrawerProps {
  isOpen: boolean;
  entries: HistoryEntry[];
  onClose: () => void;
  onSelectEntry: (entry: HistoryEntry) => void;
  onDeleteEntry: (id: string) => void;
  onClearHistory: () => void;
}

function formatDate(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat(undefined, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(isoDate));
  } catch {
    return "Recently";
  }
}

export function HistoryDrawer({
  isOpen,
  entries,
  onClose,
  onSelectEntry,
  onDeleteEntry,
  onClearHistory,
}: HistoryDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="history-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/45 backdrop-blur-[1px]"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l-2 border-ink bg-cream shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b-[1.5px] border-ink bg-butter-yellow/70 px-5 py-4">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-ink/75">
                  Local archive ({entries.length}/10)
                </span>
                <h2
                  id="history-drawer-title"
                  className="text-xl font-extrabold tracking-tight text-ink"
                >
                  Generation History
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close generation history"
                className="flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-ink bg-white text-ink hover:bg-soft-pink transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={2.5} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5">
              {entries.length === 0 ? (
                <div className="mt-8 rounded-2xl border-[1.5px] border-dashed border-ink/50 bg-white p-6 text-center">
                  <p className="font-serif italic text-xl font-bold text-ink">
                    Nothing saved yet.
                  </p>
                  <p className="mt-2 text-sm text-ink/70">
                    Your last 10 generated ideas are automatically saved right
                    here in your browser.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3.5">
                  {entries.map((entry) => {
                    const isMusic = entry.input.contentType === "music";
                    const Icon = isMusic ? Music2 : Clapperboard;
                    const firstTitle =
                      entry.output.titles[0] ?? "Untitled generation";
                    return (
                      <li
                        key={entry.id}
                        className="rounded-xl bg-white p-4 zine-card-sm"
                      >
                        <div className="mb-2 flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border border-ink px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink ${
                              isMusic ? "bg-soft-pink" : "bg-pastel-blue"
                            }`}
                          >
                            <Icon className="h-3 w-3" strokeWidth={2.2} />
                            <span>{entry.input.contentType}</span>
                          </span>
                          <span className="font-mono text-[11px] text-ink/60">
                            {formatDate(entry.createdAt)}
                          </span>
                        </div>

                        <h3 className="text-sm font-extrabold leading-snug text-ink">
                          {firstTitle}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink/75">
                          {entry.input.idea}
                        </p>

                        <div className="mt-3 flex items-center justify-between gap-2 pt-2 border-t border-ink/10">
                          <button
                            type="button"
                            onClick={() => onSelectEntry(entry)}
                            className="inline-flex items-center gap-1 rounded-full border border-ink bg-butter-yellow px-3 py-1 text-xs font-bold text-ink hover:bg-sage-green transition-colors cursor-pointer"
                          >
                            <span>Reopen</span>
                            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                          </button>

                          <button
                            type="button"
                            onClick={() => onDeleteEntry(entry.id)}
                            aria-label={`Delete history item: ${firstTitle}`}
                            className="inline-flex items-center gap-1 rounded-full border border-ink/30 px-2.5 py-1 text-xs font-semibold text-ink/70 hover:border-ink hover:bg-soft-pink hover:text-ink transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-3 w-3" strokeWidth={2.2} />
                            <span>Delete</span>
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer */}
            {entries.length > 0 && (
              <div className="border-t-[1.5px] border-ink bg-white px-5 py-3.5 flex items-center justify-between">
                <span className="text-xs text-ink/65 font-medium">
                  Stored locally in browser
                </span>
                <button
                  type="button"
                  onClick={onClearHistory}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink bg-soft-pink/70 px-3.5 py-1.5 text-xs font-bold text-ink hover:bg-soft-pink transition-colors cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" strokeWidth={2.2} />
                  <span>Clear history</span>
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
