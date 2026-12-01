import React from "react";

const TICKER_ITEMS = [
  "MAKE SOMETHING GREAT",
  "FROM IDEA TO UPLOAD",
  "LESS WRITING, MORE CREATING",
] as const;

function MarqueeTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-6 pr-6"
    >
      {Array.from({ length: 3 }).map((_, repeatIdx) =>
        TICKER_ITEMS.map((phrase, idx) => (
          <React.Fragment key={`${repeatIdx}-${idx}`}>
            <span className="whitespace-nowrap font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-ink">
              {phrase}
            </span>
            <span
              aria-hidden="true"
              className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-ink bg-butter-yellow text-[11px] font-bold text-ink animate-spin-slow"
            >
              ✳
            </span>
          </React.Fragment>
        ))
      )}
    </div>
  );
}

export function Marquee() {
  return (
    <div
      aria-label="Creative studio ticker"
      className="relative overflow-hidden border-b-[1.5px] border-ink bg-white py-2.5 select-none"
    >
      <div className="animate-marquee flex w-max items-center">
        <MarqueeTrack />
        <MarqueeTrack hidden />
      </div>
    </div>
  );
}
