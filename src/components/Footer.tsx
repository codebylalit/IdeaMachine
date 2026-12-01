import React from "react";
import { IdeaMachineLogo } from "@/components/Navbar";
import { PixelHand } from "@/components/ScrapbookDecor";

const GITHUB_REPO_URL = "https://github.com/lalit/idea-machine";

export function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-ink text-white">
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
              className="text-white/80 hover:text-butter-yellow transition-colors"
            >
              Generator
            </a>
            <a
              href="#how-it-works"
              className="text-white/80 hover:text-butter-yellow transition-colors"
            >
              How it works
            </a>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/30 px-3 py-1 text-white/90 hover:border-butter-yellow hover:text-butter-yellow transition-colors"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        {/* Oversized Mixed-Style Editorial Statement */}
        <div className="relative pt-8 pb-4">
          <div
            aria-label="Less typing. More creating."
            className="select-none text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.02]"
          >
            <span aria-hidden="true" className="block">
              <span>Less </span>
              <span className="font-pixel text-[0.78em] tracking-normal text-butter-yellow">
                typing
              </span>
              <span className="bubble-letter-light">.</span>
            </span>
            <span aria-hidden="true" className="mt-1 block">
              <span className="font-serif italic font-semibold text-soft-pink">
                More{" "}
              </span>
              <span className="bubble-letter-light">creating.</span>
            </span>
          </div>

          <div className="pointer-events-none mt-4 sm:mt-0 sm:absolute sm:right-6 sm:bottom-3">
            <PixelHand className="w-10 h-10 sm:w-12 sm:h-12" />
          </div>
        </div>
      </div>
    </footer>
  );
}
