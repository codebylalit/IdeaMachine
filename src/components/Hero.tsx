"use client";

import React from "react";
import { motion } from "framer-motion";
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

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b-[1.5px] border-ink bg-cream paper-grain pt-10 pb-10 sm:pt-14 sm:pb-14 lg:pt-16 lg:pb-16"
    >
      {/* Subtle floating decorative stickers — tucked around margins */}
      <div className="pointer-events-none mx-auto max-w-6xl relative px-4 sm:px-6 lg:px-8">
        {/* Top-left floating stars & film strip */}
        <motion.div
          initial={{ opacity: 0, y: 8, rotate: -10 }}
          animate={{ opacity: 1, y: 0, rotate: -8 }}
          transition={{ duration: 0.45 }}
          className="hidden md:block absolute left-6 -top-2"
        >
          <GoldenStar className="w-9 h-9" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="hidden lg:block absolute left-4 top-28 -rotate-12"
        >
          <FilmStrip className="w-28 h-14" />
        </motion.div>

        {/* Top-right speech bubble & sparkles */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="hidden md:block absolute right-10 top-0 rotate-6"
        >
          <SpeechBubbleDots className="w-14 h-11" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="hidden lg:block absolute right-8 top-32 rotate-12"
        >
          <HandDrawnSparkle className="w-8 h-8" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.18 }}
          className="hidden md:block absolute right-24 bottom-6"
        >
          <PixelCursor className="w-8 h-8" />
        </motion.div>

        {/* Center editorial stack */}
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
          {/* Tilted sticker badge */}
          <motion.div
            initial={{ opacity: 0, y: -8, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: -2 }}
            transition={{ duration: 0.4 }}
            className="mb-5 inline-flex items-center gap-1.5 rounded-md border-[1.5px] border-ink bg-soft-pink px-3.5 py-1.5 font-mono text-xs font-bold tracking-[0.14em] text-ink shadow-[3px_3px_0px_#252321]"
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
            className="select-none text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-extrabold tracking-tight leading-[1.02] text-ink"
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
                <span className="absolute inset-x-0 bottom-1 h-4 sm:h-5 -z-0 bg-sage-green -rotate-1 border border-ink/60 rounded-xs" />
              </span>
            </span>
          </motion.h1>

          {/* Supporting copy */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-ink/80 font-medium"
          >
            Turn your next song or film into scroll-stopping YouTube titles,
            descriptions and hashtags. A little creative magic, powered by AI.
          </motion.p>
        </div>

        {/* Bottom scrapbook collage strip (camera, headphones, vinyl, stars) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="relative z-10 mt-8 sm:mt-10 flex items-end justify-center gap-3 sm:gap-8 md:gap-12"
        >
          <div className="transition-transform duration-200 hover:-rotate-6 hover:-translate-y-1">
            <VintageFilmCamera className="w-20 h-16 sm:w-28 sm:h-24" />
          </div>

          <GoldenStar className="hidden sm:block w-6 h-6 mb-10 -rotate-12" />

          <div className="transition-transform duration-200 hover:rotate-6 hover:-translate-y-1">
            <RetroHeadphones className="w-20 h-20 sm:w-24 sm:h-24" />
          </div>

          <HandDrawnSparkle className="hidden sm:block w-6 h-6 mb-12" />

          <div className="transition-transform duration-200 hover:rotate-3 hover:-translate-y-1">
            <VinylRecord className="w-24 h-20 sm:w-32 sm:h-24" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
