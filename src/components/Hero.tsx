"use client";

import React, { useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FilmStrip,
  GoldenStar,
  HandDrawnSparkle,
  PixelCursor,
  RetroHeadphones,
  SpeechBubbleDots,
  VintageFilmCamera,
  VinylRecord,
} from "@/components/ScrapbookDecor";
import { SPRING_POP } from "@/lib/motion";
import type { ContentType } from "@/types/idea";

interface HeroProps {
  onQuickSelectMode?: (mode: ContentType) => void;
}

const STUDIO_QUOTES = [
  "Action!",
  "Drop the beat!",
  "Pure cinema.",
  "Hit record!",
  "Ship it ✦",
] as const;

export function Hero({ onQuickSelectMode }: HeroProps) {
  const underlineGradientId = useId();
  const [starSpins, setStarSpins] = useState(0);
  const [miniStarSpins, setMiniStarSpins] = useState(0);
  const [sparkleTwists, setSparkleTwists] = useState(0);
  const [miniSparkleTwists, setMiniSparkleTwists] = useState(0);
  const [filmAdvance, setFilmAdvance] = useState(0);
  const [cursorClicks, setCursorClicks] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState<number | null>(null);
  const [cameraFlash, setCameraFlash] = useState(false);
  const [headphoneBeat, setHeadphoneBeat] = useState(0);
  const [vinylSpinning, setVinylSpinning] = useState(false);
  const [activeHint, setActiveHint] = useState<string | null>(null);

  const hintTimerRef = useRef<number | null>(null);
  const quoteTimerRef = useRef<number | null>(null);

  function showMiniHint(label: string) {
    if (hintTimerRef.current) {
      window.clearTimeout(hintTimerRef.current);
    }
    setActiveHint(label);
    hintTimerRef.current = window.setTimeout(() => {
      setActiveHint(null);
    }, 1500);
  }

  function handleSpeechClick() {
    if (quoteTimerRef.current) {
      window.clearTimeout(quoteTimerRef.current);
    }
    setQuoteIdx((prev) =>
      prev === null ? 0 : (prev + 1) % STUDIO_QUOTES.length
    );
    quoteTimerRef.current = window.setTimeout(() => {
      setQuoteIdx(null);
    }, 2000);
  }

  function handleCameraClick() {
    setCameraFlash(true);
    window.setTimeout(() => setCameraFlash(false), 260);
    onQuickSelectMode?.("film");
    showMiniHint("Film mode ready");
  }

  function handleHeadphonesClick() {
    setHeadphoneBeat((c) => c + 1);
    onQuickSelectMode?.("music");
    showMiniHint("Music mode ready");
  }

  function handleVinylClick() {
    setVinylSpinning((prev) => {
      const next = !prev;
      showMiniHint(next ? "Spinning LP" : "LP paused");
      return next;
    });
  }

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b-[1.5px] border-ink bg-cream paper-grain pt-8 pb-8 sm:pt-14 sm:pb-14 lg:pt-16 lg:pb-16"
    >
      <div className="mx-auto max-w-6xl relative px-4 sm:px-6 lg:px-8">
        {/* Top-left clickable Golden Star */}
        <motion.button
          type="button"
          onClick={() => {
            setStarSpins((c) => c + 1);
            showMiniHint("✦ Sparked!");
          }}
          aria-label="Spin golden star"
          title="Click to spin"
          initial={{ opacity: 0, y: 8, rotate: -10 }}
          animate={{
            opacity: 1,
            y: 0,
            rotate: -8 + starSpins * 360,
          }}
          whileHover={{ scale: 1.15, rotate: -8 + starSpins * 360 + 12 }}
          whileTap={{ scale: 0.85 }}
          transition={SPRING_POP}
          className="absolute left-3 -top-3 md:left-6 md:-top-2 z-20 cursor-pointer rounded-full focus-visible:outline-offset-4"
        >
          <GoldenStar className="w-7 h-7 md:w-9 md:h-9" />
        </motion.button>

        {/* Left clickable Film Strip */}
        <motion.button
          type="button"
          onClick={() => {
            setFilmAdvance((c) => c + 1);
            showMiniHint("35mm frame");
          }}
          aria-label="Advance 35mm film strip"
          title="Click to advance film"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{
            opacity: 1,
            scale: 1,
            x: filmAdvance % 2 === 1 ? -8 : 0,
            rotate: -12 + (filmAdvance % 2 === 1 ? 4 : 0),
          }}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.92 }}
          transition={SPRING_POP}
          className="hidden lg:block absolute left-4 top-28 z-20 cursor-pointer rounded-md"
        >
          <FilmStrip className="w-28 h-14" />
        </motion.button>

        {/* Top-right clickable Speech Bubble */}
        <div className="hidden md:block absolute right-10 top-0 z-20">
          <motion.button
            type="button"
            onClick={handleSpeechClick}
            aria-label="Reveal studio note"
            title="Click for a studio note"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0, rotate: 6 }}
            whileHover={{ scale: 1.1, rotate: 2 }}
            whileTap={{ scale: 0.88 }}
            transition={SPRING_POP}
            className="cursor-pointer rounded-xl"
          >
            <SpeechBubbleDots className="w-14 h-11" />
          </motion.button>

          <AnimatePresence>
            {quoteIdx !== null && (
              <motion.span
                key={quoteIdx}
                initial={{ opacity: 0, y: 4, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.85 }}
                transition={SPRING_POP}
                className="pointer-events-none absolute -bottom-7 right-0 whitespace-nowrap rounded-full border border-ink bg-butter-yellow px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink shadow-[2px_2px_0px_#252321]"
              >
                {STUDIO_QUOTES[quoteIdx]}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Right clickable Hand-Drawn Sparkle */}
        <motion.button
          type="button"
          onClick={() => setSparkleTwists((c) => c + 1)}
          aria-label="Twinkle sparkle"
          title="Click to twinkle"
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            rotate: 12 + sparkleTwists * 180,
          }}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.8 }}
          transition={SPRING_POP}
          className="hidden lg:block absolute right-8 top-32 z-20 cursor-pointer rounded-full"
        >
          <HandDrawnSparkle className="w-8 h-8" />
        </motion.button>

        {/* Bottom-right clickable Pixel Cursor */}
        <motion.button
          type="button"
          onClick={() => {
            setCursorClicks((c) => c + 1);
            showMiniHint("Double-click!");
          }}
          aria-label="Click retro pixel cursor"
          title="Click me"
          initial={{ opacity: 0, x: 6 }}
          animate={{
            opacity: 1,
            x: 0,
            y: cursorClicks > 0 ? [0, -5, 2, 0] : 0,
          }}
          whileHover={{ scale: 1.15, rotate: -6 }}
          whileTap={{ scale: 0.78, y: 3 }}
          transition={{ duration: 0.25 }}
          className="hidden md:block absolute right-24 bottom-6 z-20 cursor-pointer rounded-md"
        >
          <PixelCursor className="w-8 h-8" />
        </motion.button>

        {/* Center editorial stack */}
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
          {/* Tilted sticker badge */}
          <motion.div
            initial={{ opacity: 0, y: -8, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: -2 }}
            whileHover={{ rotate: 0, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_POP}
            className="mb-5 inline-flex items-center gap-1.5 rounded-md border-[1.5px] border-ink bg-soft-pink px-3.5 py-1.5 font-mono text-xs font-bold tracking-[0.14em] text-ink shadow-[3px_3px_0px_#252321] select-none cursor-default"
          >
            <span>MADE FOR CREATIVE MINDS</span>
          </motion.div>

          {/* Expressive mixed-typography headline */}
          <motion.h1
            id="hero-heading"
            aria-label="Big ideas. Little effort."
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="select-none text-[2.5rem] sm:text-6xl md:text-7xl lg:text-[5.25rem] font-extrabold tracking-tight leading-[1.06] sm:leading-[1.02] text-ink"
          >
            <span aria-hidden="true" className="block">
              <span className="inline-block rounded-xl border-2 border-ink bg-butter-yellow px-2.5 py-0.5 mr-1 shadow-[3px_3px_0px_#252321] -rotate-2">
                B
              </span>
              <span>ig </span>
              <span className="font-pixel text-[0.82em] tracking-normal text-ink">
                i
              </span>
              <span className="font-serif italic font-bold">deas.</span>
            </span>
            <span aria-hidden="true" className="mt-1.5 block">
              <span className="inline-block rounded-xl border-2 border-ink bg-pastel-blue px-2.5 py-0.5 mr-1 shadow-[3px_3px_0px_#252321] rotate-2">
                L
              </span>
              <span>i</span>
              <span className="font-pixel text-[0.8em] tracking-normal">tt</span>
              <span>le </span>
              <span className="relative inline-block">
                <span className="relative z-10 font-serif italic font-bold">
                  effort.
                </span>
                <svg
                  viewBox="0 0 220 24"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1.5 sm:-bottom-2.5 -left-2 -right-2 h-4 sm:h-5 w-[calc(100%+1rem)] overflow-visible"
                >
                  <defs>
                    <linearGradient
                      id={underlineGradientId}
                      gradientUnits="userSpaceOnUse"
                      x1="0"
                      y1="0"
                      x2="220"
                      y2="24"
                    >
                      <stop offset="0%" stopColor="var(--underline-start)" />
                      <stop offset="50%" stopColor="var(--underline-mid)" />
                      <stop offset="100%" stopColor="var(--underline-end)" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d="M18 7.5 L202 12.5"
                    stroke={`url(#${underlineGradientId})`}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    opacity="0.9"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.9 }}
                    transition={{ duration: 0.35, delay: 0.25, ease: "easeOut" }}
                  />
                  <motion.path
                    d="M20 11.5 L198 5.5"
                    stroke={`url(#${underlineGradientId})`}
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.82"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.82 }}
                    transition={{ duration: 0.32, delay: 0.42, ease: "easeOut" }}
                  />
                  <motion.path
                    d="M3 19 Q110 15.5 217 14"
                    stroke={`url(#${underlineGradientId})`}
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.42, delay: 0.56, ease: "easeOut" }}
                  />
                </svg>
              </span>
            </span>
          </motion.h1>

          {/* Supporting copy */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="mt-5 sm:mt-6 max-w-xl px-1 sm:px-0 text-[15px] sm:text-lg leading-relaxed text-ink/80 font-medium"
          >
            Turn your next song or film into scroll-stopping YouTube titles,
            descriptions and hashtags. A little creative magic, powered by AI.
          </motion.p>
        </div>

        {/* Bottom interactive scrapbook collage strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="relative z-10 mt-6 sm:mt-10 flex items-end justify-center gap-5 sm:gap-8 md:gap-12"
        >
          {/* Floating playful interaction hint pill */}
          <AnimatePresence>
            {activeHint && (
              <motion.span
                key={activeHint}
                initial={{ opacity: 0, y: 6, scale: 0.88 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.88 }}
                transition={SPRING_POP}
                className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-ink bg-white px-3 py-0.5 font-mono text-[11px] font-bold text-ink shadow-[2px_2px_0px_#252321]"
              >
                {activeHint}
              </motion.span>
            )}
          </AnimatePresence>

          {/* Vintage Film Camera -> selects Film mode */}
          <motion.button
            type="button"
            onClick={handleCameraClick}
            aria-label="Switch to Film mode"
            title="Click for Film mode"
            animate={
              cameraFlash
                ? { scale: [1, 1.12, 1], rotate: [-4, 4, 0] }
                : { scale: 1, rotate: 0 }
            }
            whileHover={{ rotate: -6, y: -4, scale: 1.06 }}
            whileTap={{ scale: 0.9, y: 2 }}
            transition={SPRING_POP}
            className="relative cursor-pointer rounded-xl"
          >
            {cameraFlash && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-xl bg-butter-yellow/70 blur-sm"
              />
            )}
            <VintageFilmCamera className="relative w-20 h-16 sm:w-28 sm:h-24" />
          </motion.button>

          {/* Small Golden Star */}
          <motion.button
            type="button"
            onClick={() => setMiniStarSpins((c) => c + 1)}
            aria-label="Spin small star"
            title="Click to spin"
            animate={{ rotate: -12 + miniStarSpins * 360 }}
            whileHover={{ scale: 1.25 }}
            whileTap={{ scale: 0.8 }}
            transition={SPRING_POP}
            className="hidden sm:block mb-10 cursor-pointer rounded-full"
          >
            <GoldenStar className="w-6 h-6" />
          </motion.button>

          {/* Retro Headphones -> selects Music mode */}
          <motion.button
            type="button"
            onClick={handleHeadphonesClick}
            aria-label="Switch to Music mode"
            title="Click for Music mode"
            key={headphoneBeat}
            animate={
              headphoneBeat > 0
                ? { rotate: [0, -10, 10, -5, 0], y: [0, -6, 0] }
                : undefined
            }
            whileHover={{ rotate: 6, y: -4, scale: 1.06 }}
            whileTap={{ scale: 0.9, y: 2 }}
            transition={{ duration: 0.35 }}
            className="cursor-pointer rounded-xl"
          >
            <RetroHeadphones className="w-20 h-20 sm:w-24 sm:h-24" />
          </motion.button>

          {/* Small Hand-Drawn Sparkle */}
          <motion.button
            type="button"
            onClick={() => setMiniSparkleTwists((c) => c + 1)}
            aria-label="Twinkle small sparkle"
            title="Click to twinkle"
            animate={{ rotate: miniSparkleTwists * 180 }}
            whileHover={{ scale: 1.25 }}
            whileTap={{ scale: 0.8 }}
            transition={SPRING_POP}
            className="hidden sm:block mb-12 cursor-pointer rounded-full"
          >
            <HandDrawnSparkle className="w-6 h-6" />
          </motion.button>

          {/* Vinyl Record -> toggles spinning */}
          <motion.button
            type="button"
            onClick={handleVinylClick}
            aria-label={vinylSpinning ? "Pause vinyl record" : "Spin vinyl record"}
            title="Click to spin vinyl"
            animate={
              vinylSpinning
                ? { rotate: [0, -2, 2, 0], y: [0, -2, 0] }
                : { rotate: 0, y: 0 }
            }
            whileHover={{ rotate: 3, y: -4, scale: 1.05 }}
            whileTap={{ scale: 0.92, y: 2 }}
            transition={
              vinylSpinning
                ? { repeat: Infinity, duration: 0.7, ease: "easeInOut" }
                : SPRING_POP
            }
            className="cursor-pointer rounded-xl"
          >
            <VinylRecord className="w-24 h-20 sm:w-32 sm:h-24" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
