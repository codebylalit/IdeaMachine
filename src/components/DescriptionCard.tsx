"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { TACTILE_HOVER, TACTILE_TAP } from "@/lib/motion";

interface DescriptionCardProps {
  description: string;
  onDescriptionChange: (value: string) => void;
  onCopyDescription: (description: string) => Promise<boolean>;
}

export function DescriptionCard({
  description,
  onDescriptionChange,
  onCopyDescription,
}: DescriptionCardProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const ok = await onCopyDescription(description);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <div className="rounded-2xl bg-pastel-blue p-4 sm:p-6 zine-card">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-ink/70">
            02 / Description
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-ink">
            YouTube Description
          </h3>
        </div>

        <motion.button
          type="button"
          whileHover={TACTILE_HOVER}
          whileTap={TACTILE_TAP}
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-full border border-ink/80 bg-white px-3.5 py-1.5 text-xs font-bold text-ink hover:bg-butter-yellow transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" strokeWidth={2.2} />
              <span>Copy</span>
            </>
          )}
        </motion.button>
      </div>

      <label htmlFor="generated-description" className="sr-only">
        Editable YouTube description
      </label>
      <div className="studio-input-sheet overflow-hidden rounded-xl border-[1.5px] border-ink bg-white transition-colors">
        <textarea
          id="generated-description"
          rows={7}
          value={description}
          onChange={(e) => onDescriptionChange(e.target.value)}
          className="block w-full resize-none bg-transparent p-3.5 sm:p-4 text-base sm:text-sm leading-[1.65] text-ink focus:outline-none min-h-[188px]"
        />
        <div className="flex items-center justify-between gap-2 border-t border-ink/10 bg-cream/40 px-4 py-2 font-mono text-[11px] text-ink/65">
          <span>Click anywhere above to edit before copying</span>
          <span className="font-bold text-ink/80">
            {description.length.toLocaleString()} chars
          </span>
        </div>
      </div>
    </div>
  );
}
