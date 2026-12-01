"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { IdeaMachineLogo } from "@/components/Navbar";
import { PixelHand } from "@/components/ScrapbookDecor";

const GITHUB_REPO_URL = "https://github.com/codebylalit/IdeaMachine";
const TYPING_WORD = "typing.";

const LIVE_DOTS = [
  { colorClass: "text-[#FFF0A6]", delay: 0 },
  { colorClass: "text-[#F5CFDB]", delay: 0.25 },
  { colorClass: "text-[#D5EDF0]", delay: 0.5 },
] as const;

export function Footer() {
  const [charCount, setCharCount] = useState(TYPING_WORD.length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let delay = isDeleting ? 75 : 130;

    if (!isDeleting && charCount === TYPING_WORD.length) {
      delay = 1800;
    } else if (isDeleting && charCount === 0) {
      delay = 420;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charCount < TYPING_WORD.length) {
          setCharCount((prev) => prev + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        if (charCount > 0) {
          setCharCount((prev) => prev - 1);
        } else {
          setIsDeleting(false);
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting]);

  const typedText = TYPING_WORD.slice(0, charCount);
  const hasPeriod = typedText.endsWith(".");
  const typedBody = hasPeriod ? typedText.slice(0, -1) : typedText;

  return (
    <footer className="border-t-2 border-ink/80 bg-[var(--footer-bg)] text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        {/* Top Meta Row */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between border-b border-white/15 pb-8">
          <div className="space-y-2.5">
            <IdeaMachineLogo light />
            <p className="text-sm text-white/80 font-medium">
              Built for creative minds. Powered by Gemini AI.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono uppercase tracking-wider">
            <a
              href="#generator"
              className="text-white/80 hover:text-[#FFF0A6] transition-colors"
            >
              Generator
            </a>
            <a
              href="#how-it-works"
              className="text-white/80 hover:text-[#FFF0A6] transition-colors"
            >
              How it works
            </a>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/30 px-3 py-1 text-white/90 hover:border-[#FFF0A6] hover:text-[#FFF0A6] transition-colors"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        {/* Oversized Mixed-Style Editorial Statement */}
        <div className="relative pt-8 pb-4">
          <div
            aria-label="Less typing. More creating."
            className="select-none text-[2.15rem] sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.04] sm:leading-[1.02]"
          >
            <span aria-hidden="true" className="block">
              <span>Less </span>
              <span className="relative inline-block font-pixel text-[0.78em] tracking-normal text-[#FFF0A6]">
                <span className="invisible">{TYPING_WORD}</span>
                <span className="absolute inset-0 inline-flex items-baseline whitespace-nowrap">
                  <span>{typedBody}</span>
                  {hasPeriod ? (
                    <motion.span
                      animate={{ opacity: [1, 1, 0, 0] }}
                      transition={{
                        repeat: Infinity,
                        duration: 0.9,
                        times: [0, 0.49, 0.5, 1],
                      }}
                      className="inline-block"
                    >
                      .
                    </motion.span>
                  ) : null}
                  <motion.span
                    animate={{ opacity: [1, 1, 0, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.9,
                      times: [0, 0.49, 0.5, 1],
                    }}
                    className="ml-0.5 inline-block h-[0.82em] w-[0.14em] translate-y-[0.06em] bg-[#FFF0A6]"
                  />
                </span>
              </span>
            </span>
            <span aria-hidden="true" className="mt-1 block">
              <span className="font-serif italic font-semibold text-[#F5CFDB]">
                More{" "}
              </span>
              <span className="bubble-letter-light">creating</span>
              <span className="ml-1 inline-flex items-baseline gap-1">
                {LIVE_DOTS.map((dot, idx) => (
                  <motion.span
                    key={idx}
                    animate={{
                      opacity: [0.2, 1, 1, 0.2],
                      y: [3, -6, 0, 3],
                      scale: [0.85, 1.15, 1, 0.85],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 2.1,
                      delay: dot.delay,
                      ease: "easeInOut",
                    }}
                    className={`inline-block ${dot.colorClass}`}
                  >
                    .
                  </motion.span>
                ))}
              </span>
            </span>
          </div>

          <motion.button
            type="button"
            whileHover={{ rotate: -10, y: -3 }}
            whileTap={{ scale: 0.9, rotate: 12 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            title="Back to top"
            className="mt-4 sm:mt-0 sm:absolute sm:right-6 sm:bottom-3 cursor-pointer"
          >
            <PixelHand className="w-10 h-10 sm:w-12 sm:h-12" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
