"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LOADING_MESSAGES } from "@/lib/constants";
import { GoldenStar, HandDrawnSparkle } from "@/components/ScrapbookDecor";

export function LoadingState() {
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
      <div className="rounded-2xl bg-butter-yellow/65 p-8 sm:p-12 text-center zine-card">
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

        <p className="font-serif italic text-2xl sm:text-3xl font-bold text-ink">
          {LOADING_MESSAGES[messageIndex]}
        </p>
        <p className="mt-2 font-mono text-xs uppercase tracking-widest text-ink/70">
          Crafting titles, description &amp; hashtags
        </p>
      </div>
    </div>
  );
}
