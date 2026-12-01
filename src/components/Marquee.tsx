import React from "react";
import { MARQUEE_TEXT } from "@/lib/constants";

export function Marquee() {
  const repeated = Array.from({ length: 6 }, () => MARQUEE_TEXT);

  return (
    <div
      aria-label="Creative studio ticker"
      className="relative overflow-hidden border-b-[1.5px] border-ink bg-white py-2.5"
    >
      <div className="animate-marquee select-none">
        {repeated.map((text, index) => (
          <span
            key={index}
            aria-hidden={index > 0}
            className="mx-4 inline-flex items-center gap-3 font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-ink"
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
