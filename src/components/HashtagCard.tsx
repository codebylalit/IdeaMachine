"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, X } from "lucide-react";
import { SPRING_POP, TACTILE_HOVER, TACTILE_TAP } from "@/lib/motion";

interface HashtagCardProps {
  hashtags: string[];
  onRemoveHashtag: (index: number) => void;
  onCopyAllHashtags: (hashtags: string[]) => Promise<boolean>;
}

export function HashtagCard({
  hashtags,
  onRemoveHashtag,
  onCopyAllHashtags,
}: HashtagCardProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopyAll() {
    const ok = await onCopyAllHashtags(hashtags);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <div className="rounded-2xl bg-sage-green p-4 sm:p-6 zine-card">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-ink/70">
            03 / Discovery ({hashtags.length})
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-ink">
            Hashtags
          </h3>
        </div>

        <motion.button
          type="button"
          disabled={hashtags.length === 0}
          whileHover={hashtags.length > 0 ? TACTILE_HOVER : undefined}
          whileTap={hashtags.length > 0 ? TACTILE_TAP : undefined}
          onClick={handleCopyAll}
          className="inline-flex items-center gap-1.5 rounded-full border border-ink/80 bg-white px-3.5 py-1.5 text-xs font-bold text-ink hover:bg-butter-yellow transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
              <span>Copied all</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" strokeWidth={2.2} />
              <span>Copy all</span>
            </>
          )}
        </motion.button>
      </div>

      {hashtags.length === 0 ? (
        <p className="rounded-xl border border-dashed border-ink/50 bg-white/80 p-4 text-sm font-medium text-ink/75">
          All hashtags removed. Regenerate to fetch a fresh set.
        </p>
      ) : (
        <div className="rounded-xl border-[1.5px] border-ink bg-white p-3.5 sm:p-4">
          <ul
            className="flex flex-wrap gap-2"
            aria-label="Generated hashtags"
          >
            <AnimatePresence initial={false}>
              {hashtags.map((tag, index) => (
                <motion.li
                  key={`${tag}-${index}`}
                  layout
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={SPRING_POP}
                  className="inline-flex items-center gap-1 rounded-full border border-ink/75 bg-cream/70 pl-3 pr-1.5 py-1 text-xs sm:text-[13px] font-semibold text-ink transition-colors hover:bg-butter-yellow/60"
                >
                  <span>{tag}</span>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.82 }}
                    onClick={() => onRemoveHashtag(index)}
                    aria-label={`Remove ${tag}`}
                    className="flex h-6 w-6 sm:h-5 sm:w-5 items-center justify-center rounded-full text-ink/60 hover:bg-soft-pink hover:text-ink transition-colors cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5 sm:h-3 sm:w-3" strokeWidth={2.4} />
                  </motion.button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <p className="mt-3 border-t border-ink/10 pt-2.5 font-mono text-[11px] text-ink/60">
            Click × on any tag to trim before copying.
          </p>
        </div>
      )}
    </div>
  );
}
