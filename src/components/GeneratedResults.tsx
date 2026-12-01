"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  CheckCheck,
  Copy,
  Download,
  PlusCircle,
  RefreshCw,
} from "lucide-react";
import { SPRING_GENTLE, TACTILE_HOVER, TACTILE_TAP } from "@/lib/motion";
import { DescriptionCard } from "@/components/DescriptionCard";
import { HashtagCard } from "@/components/HashtagCard";
import { TitleCard } from "@/components/TitleCard";

interface GeneratedResultsProps {
  titles: string[];
  selectedTitleIndex: number;
  description: string;
  hashtags: string[];
  copiedAll: boolean;
  isGenerating: boolean;
  onSelectTitle: (index: number) => void;
  onDescriptionChange: (value: string) => void;
  onRemoveHashtag: (index: number) => void;
  onCopyTitle: (title: string, index: number) => Promise<boolean>;
  onCopyDescription: (description: string) => Promise<boolean>;
  onCopyAllHashtags: (hashtags: string[]) => Promise<boolean>;
  onCopyEverything: () => Promise<void>;
  onDownloadTxt: () => void;
  onRegenerate: () => void;
  onStartNew: () => void;
}

export function GeneratedResults({
  titles,
  selectedTitleIndex,
  description,
  hashtags,
  copiedAll,
  isGenerating,
  onSelectTitle,
  onDescriptionChange,
  onRemoveHashtag,
  onCopyTitle,
  onCopyDescription,
  onCopyAllHashtags,
  onCopyEverything,
  onDownloadTxt,
  onRegenerate,
  onStartNew,
}: GeneratedResultsProps) {
  return (
    <div id="results" aria-labelledby="results-heading" className="mx-auto max-w-6xl">
      {/* Section Heading */}
      <div className="mb-7 text-center">
        <span className="mb-3 inline-block rounded-full border border-ink bg-butter-yellow px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-ink shadow-[2px_2px_0px_#252321]">
          Ready for YouTube
        </span>
        <h2
          id="results-heading"
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-ink"
        >
          Fresh out of the{" "}
          <span className="font-serif italic font-semibold">idea machine.</span>
        </h2>
        <p className="mt-2.5 text-base sm:text-lg text-ink/75 font-medium">
          Your next upload just got a little easier.
        </p>
      </div>

        {/* Global Action Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
          <motion.button
            type="button"
            whileHover={TACTILE_HOVER}
            whileTap={TACTILE_TAP}
            onClick={onCopyEverything}
            className="zine-btn inline-flex items-center gap-2 rounded-full bg-butter-yellow px-5 py-2.5 text-sm font-extrabold text-ink cursor-pointer"
          >
            {copiedAll ? (
              <>
                <CheckCheck className="h-4 w-4" strokeWidth={2.4} />
                <span>Copied everything!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" strokeWidth={2.2} />
                <span>Copy everything</span>
              </>
            )}
          </motion.button>

          <motion.button
            type="button"
            disabled={isGenerating}
            whileHover={isGenerating ? undefined : TACTILE_HOVER}
            whileTap={isGenerating ? undefined : TACTILE_TAP}
            onClick={onRegenerate}
            className="zine-btn inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-ink cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" strokeWidth={2.2} />
            <span>Regenerate</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={TACTILE_HOVER}
            whileTap={TACTILE_TAP}
            onClick={onDownloadTxt}
            className="zine-btn inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-ink cursor-pointer"
          >
            <Download className="h-4 w-4" strokeWidth={2.2} />
            <span>Download as TXT</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={TACTILE_HOVER}
            whileTap={TACTILE_TAP}
            onClick={onStartNew}
            className="zine-btn inline-flex items-center gap-2 rounded-full bg-cream px-5 py-2.5 text-sm font-bold text-ink cursor-pointer"
          >
            <PlusCircle className="h-4 w-4" strokeWidth={2.2} />
            <span>Start a new idea</span>
          </motion.button>
        </div>

        {/* Balanced Asymmetric Studio Bento Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING_GENTLE, delay: 0.04 }}
            className="lg:col-span-6"
          >
            <TitleCard
              titles={titles}
              selectedIndex={selectedTitleIndex}
              onSelectTitle={onSelectTitle}
              onCopyTitle={onCopyTitle}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING_GENTLE, delay: 0.1 }}
            className="flex flex-col gap-5 lg:col-span-6"
          >
            <DescriptionCard
              description={description}
              onDescriptionChange={onDescriptionChange}
              onCopyDescription={onCopyDescription}
            />

            <HashtagCard
              hashtags={hashtags}
              onRemoveHashtag={onRemoveHashtag}
              onCopyAllHashtags={onCopyAllHashtags}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
