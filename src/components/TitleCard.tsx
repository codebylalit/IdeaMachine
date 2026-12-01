"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { TACTILE_HOVER, TACTILE_SUBTLE_TAP, TACTILE_TAP } from "@/lib/motion";

interface TitleCardProps {
  titles: string[];
  selectedIndex: number;
  onSelectTitle: (index: number) => void;
  onCopyTitle: (title: string, index: number) => Promise<boolean>;
}

export function TitleCard({
  titles,
  selectedIndex,
  onSelectTitle,
  onCopyTitle,
}: TitleCardProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  async function handleCopy(title: string, index: number) {
    const ok = await onCopyTitle(title, index);
    if (ok) {
      setCopiedIndex(index);
      window.setTimeout(() => {
        setCopiedIndex((curr) => (curr === index ? null : curr));
      }, 1800);
    }
  }

  return (
    <div className="rounded-2xl bg-soft-pink p-4 sm:p-6 zine-card">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-ink/70">
            01 / Titles ({titles.length})
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-ink">
            YouTube Titles
          </h3>
        </div>
        <span className="rounded-full border border-ink/80 bg-white/90 px-3 py-1 font-mono text-[11px] font-bold text-ink">
          Click to select
        </span>
      </div>

      <div
        className={`overflow-hidden rounded-xl border-[1.5px] border-ink bg-white divide-y divide-ink/15 ${titles.length > 7 ? "max-h-[420px] sm:max-h-[540px] overflow-y-auto overscroll-contain" : ""
          }`}
        role="radiogroup"
        aria-label="Generated YouTube titles"
      >
        {titles.map((title, index) => {
          const isSelected = index === selectedIndex;
          const isCopied = copiedIndex === index;
          return (
            <div
              key={`${index}-${title}`}
              className={`flex items-center justify-between gap-2.5 sm:gap-3 px-3 sm:px-4 py-3 sm:py-3.5 transition-colors ${isSelected ? "bg-butter-yellow/65" : "bg-white hover:bg-cream/60"
                }`}
            >
              <motion.button
                type="button"
                role="radio"
                aria-checked={isSelected}
                whileTap={TACTILE_SUBTLE_TAP}
                onClick={() => onSelectTitle(index)}
                className="flex min-w-0 flex-1 items-start gap-3 text-left cursor-pointer"
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-ink font-mono text-xs font-bold transition-colors ${isSelected
                    ? "bg-ink text-on-ink"
                    : "bg-cream text-ink/80"
                    }`}
                >
                  {index + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm sm:text-[15px] font-bold leading-snug text-ink break-words">
                    {title}
                  </span>
                  <span className="mt-1 inline-flex items-center gap-2 font-mono text-[11px] text-ink/60">
                    <span>{title.length} / 100 chars</span>
                    {isSelected && (
                      <span className="font-bold text-ink">
                        · Active title
                      </span>
                    )}
                  </span>
                </span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={TACTILE_HOVER}
                whileTap={TACTILE_TAP}
                onClick={() => handleCopy(title, index)}
                aria-label={`Copy title ${index + 1}`}
                title={isCopied ? "Copied" : "Copy title"}
                className={`inline-flex h-9 w-9 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full border border-ink/80 transition-colors cursor-pointer ${isCopied
                  ? "bg-sage-green text-ink"
                  : "bg-cream/80 text-ink hover:bg-butter-yellow"
                  }`}
              >
                {isCopied ? (
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                ) : (
                  <Copy className="h-3.5 w-3.5" strokeWidth={2.2} />
                )}
              </motion.button>
            </div>
          );
        })}
      </div >
    </div >
  );
}
