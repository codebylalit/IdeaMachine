"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { LOADING_MESSAGES } from "@/lib/constants";
import { TACTILE_HOVER, TACTILE_TAP } from "@/lib/motion";
import { GoldenStar, HandDrawnSparkle } from "@/components/ScrapbookDecor";

interface LoadingStateProps {
  onCancel?: () => void;
}

export function LoadingState({ onCancel }: LoadingStateProps) {
  const [messageIndex, setMessageIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const interval = window.setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 1800);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div
      aria-live="polite"
      aria-busy="true"
      className="mx-auto max-w-2xl py-4 sm:py-8"
    >
      <div className="rounded-2xl bg-butter-yellow/70 p-8 sm:p-12 text-center zine-card">
        <div className="mx-auto mb-5 flex items-center justify-center gap-4">
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { rotate: [0, 360], scale: [1, 1.08, 1] }
            }
            transition={{
              repeat: Infinity,
              duration: 4,
              ease: "linear",
            }}
          >
            <GoldenStar className="w-10 h-10" />
          </motion.div>

          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [1, 1.2, 1], rotate: [0, -15, 0] }
            }
            transition={{
              repeat: Infinity,
              duration: 1.8,
              ease: "easeInOut",
            }}
          >
            <HandDrawnSparkle className="w-8 h-8" />
          </motion.div>

          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { rotate: [360, 0], scale: [1, 1.08, 1] }
            }
            transition={{
              repeat: Infinity,
              duration: 4,
              ease: "linear",
            }}
          >
            <GoldenStar className="w-10 h-10" />
          </motion.div>
        </div>

        <div className="min-h-[2.75rem] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={messageIndex}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="font-serif italic text-2xl sm:text-3xl font-bold text-ink"
            >
              {LOADING_MESSAGES[messageIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        <p className="mt-2 font-mono text-xs uppercase tracking-widest text-ink/70">
          Crafting titles, description &amp; hashtags
        </p>

        {/* Tactile Progress Bar */}
        <div
          aria-hidden="true"
          className="mx-auto mt-6 h-2.5 w-full max-w-xs overflow-hidden rounded-full border-[1.5px] border-ink bg-white"
        >
          <motion.div
            className="h-full w-1/2 rounded-full bg-soft-pink border-r border-ink"
            animate={
              prefersReducedMotion
                ? { x: "25%" }
                : { x: ["-100%", "200%"] }
            }
            transition={{
              repeat: Infinity,
              duration: 1.4,
              ease: "easeInOut",
            }}
          />
        </div>

        {onCancel && (
          <div className="mt-6">
            <motion.button
              type="button"
              whileHover={TACTILE_HOVER}
              whileTap={TACTILE_TAP}
              onClick={onCancel}
              className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-white px-4 py-1.5 text-xs font-bold text-ink shadow-[2px_2px_0px_#252321] hover:bg-soft-pink cursor-pointer"
            >
              <X className="h-3.5 w-3.5" strokeWidth={2.4} />
              <span>Cancel request</span>
            </motion.button>
          </div>
        )}
      </div>
    </div>
  );
}
