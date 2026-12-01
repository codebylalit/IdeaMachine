"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Clapperboard, Eye, Music2 } from "lucide-react";
import { EXAMPLE_PROMPTS } from "@/lib/constants";
import { TACTILE_HOVER, TACTILE_TAP } from "@/lib/motion";
import type { ExamplePrompt } from "@/types/idea";

interface ExamplePromptsProps {
  onSelectExample: (example: ExamplePrompt) => void;
  onPreviewDemo: (example: ExamplePrompt) => void;
  disabled?: boolean;
}

const EXAMPLE_BG_CLASSES = [
  "bg-butter-yellow",
  "bg-soft-pink",
  "bg-pastel-blue",
  "bg-sage-green",
] as const;

export function ExamplePrompts({
  onSelectExample,
  onPreviewDemo,
  disabled = false,
}: ExamplePromptsProps) {
  return (
    <section
      aria-labelledby="examples-heading"
      className="border-y-[1.5px] border-ink editorial-grid py-10 sm:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <h2
            id="examples-heading"
            className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink"
          >
            Need a little{" "}
            <span className="font-serif italic font-semibold">inspiration?</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-ink/70 font-medium">
            Load any starter idea into the generator, or preview sample output
            instantly without an API key.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EXAMPLE_PROMPTS.map((example, idx) => {
            const Icon = example.contentType === "music" ? Music2 : Clapperboard;
            const bgClass =
              EXAMPLE_BG_CLASSES[idx % EXAMPLE_BG_CLASSES.length];
            return (
              <motion.article
                key={example.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`flex flex-col justify-between rounded-xl ${bgClass} p-5 text-left zine-card-sm transition-transform hover:-translate-y-1`}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-ink bg-white px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wide text-ink">
                      <Icon className="h-3 w-3" strokeWidth={2.2} />
                      <span>{example.contentType}</span>
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-ink/70">
                      {example.tone}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold tracking-tight text-ink">
                    {example.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/80">
                    {example.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <motion.button
                    type="button"
                    disabled={disabled}
                    whileHover={disabled ? undefined : TACTILE_HOVER}
                    whileTap={disabled ? undefined : TACTILE_TAP}
                    onClick={() => onSelectExample(example)}
                    className="inline-flex items-center gap-1 rounded-full border border-ink bg-white px-3 py-1.5 text-xs font-bold text-ink hover:bg-butter-yellow transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span>Use this idea</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </motion.button>

                  <motion.button
                    type="button"
                    disabled={disabled}
                    whileHover={disabled ? undefined : TACTILE_HOVER}
                    whileTap={disabled ? undefined : TACTILE_TAP}
                    onClick={() => onPreviewDemo(example)}
                    aria-label={`Preview sample output for ${example.title}`}
                    className="inline-flex items-center gap-1 rounded-full border border-ink bg-ink px-3 py-1.5 text-xs font-bold text-on-ink hover:opacity-90 transition-opacity cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Eye className="h-3.5 w-3.5" strokeWidth={2.2} />
                    <span>Preview demo</span>
                  </motion.button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
