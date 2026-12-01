import React from "react";
import { GoldenStar } from "@/components/ScrapbookDecor";

export default function Loading() {
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-cream px-4 text-center text-ink">
      <div className="rounded-2xl bg-butter-yellow/70 px-8 py-7 zine-card">
        <div className="mx-auto mb-3 flex items-center justify-center">
          <GoldenStar className="h-9 w-9 animate-spin" />
        </div>
        <p className="font-serif italic text-xl font-bold text-ink">
          Warming up the idea machine...
        </p>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-ink/70">
          Loading creative studio
        </p>
      </div>
    </div>
  );
}
