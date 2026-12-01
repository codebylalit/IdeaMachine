import React from "react";

interface DecorProps {
  className?: string;
}

export function VintageFilmCamera({ className = "w-28 h-24" }: DecorProps) {
  return (
    <svg
      viewBox="0 0 140 120"
      fill="none"
      aria-hidden="true"
      className={`sticker-svg ${className}`}
    >
      {/* Die-cut sticker shadow */}
      <g transform="translate(3, 3)" opacity="0.9">
        <rect x="26" y="42" width="76" height="54" rx="10" fill="#252321" />
        <circle cx="44" cy="28" r="16" fill="#252321" />
        <circle cx="78" cy="28" r="16" fill="#252321" />
        <path d="M102 54 L128 43 V91 L102 80 Z" fill="#252321" />
      </g>
      {/* Reels */}
      <circle
        cx="44"
        cy="28"
        r="16"
        fill="#FFF0A6"
        stroke="#252321"
        strokeWidth="2.5"
      />
      <circle cx="44" cy="28" r="5" fill="#FFFFFF" stroke="#252321" strokeWidth="2" />
      <circle cx="44" cy="18" r="2" fill="#252321" />
      <circle cx="44" cy="38" r="2" fill="#252321" />
      <circle cx="34" cy="28" r="2" fill="#252321" />
      <circle cx="54" cy="28" r="2" fill="#252321" />

      <circle
        cx="78"
        cy="28"
        r="16"
        fill="#F5CFDB"
        stroke="#252321"
        strokeWidth="2.5"
      />
      <circle cx="78" cy="28" r="5" fill="#FFFFFF" stroke="#252321" strokeWidth="2" />
      <circle cx="78" cy="18" r="2" fill="#252321" />
      <circle cx="78" cy="38" r="2" fill="#252321" />
      <circle cx="68" cy="28" r="2" fill="#252321" />
      <circle cx="88" cy="28" r="2" fill="#252321" />

      {/* Camera matte hood */}
      <path
        d="M100 54 L128 43 V91 L100 80 Z"
        fill="#D5EDF0"
        stroke="#252321"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Camera body */}
      <rect
        x="24"
        y="42"
        width="78"
        height="54"
        rx="10"
        fill="#FFFFFF"
        stroke="#252321"
        strokeWidth="2.5"
      />
      <rect
        x="32"
        y="50"
        width="44"
        height="34"
        rx="5"
        fill="#D5EDF0"
        stroke="#252321"
        strokeWidth="2"
      />
      {/* Viewfinder details */}
      <circle cx="42" cy="60" r="3" fill="#FFF0A6" stroke="#252321" strokeWidth="1.5" />
      <path d="M40 74 H68" stroke="#252321" strokeWidth="2" strokeLinecap="round" />
      {/* Rec indicator */}
      <circle cx="88" cy="55" r="4.5" fill="#F5CFDB" stroke="#252321" strokeWidth="1.75" />
      <rect x="82" y="67" width="12" height="16" rx="2" fill="#D6E4BD" stroke="#252321" strokeWidth="1.75" />
    </svg>
  );
}

export function RetroHeadphones({ className = "w-24 h-24" }: DecorProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={`sticker-svg ${className}`}
    >
      {/* Offset shadow */}
      <g transform="translate(3, 3)" opacity="0.9">
        <path
          d="M24 64 C24 38 40 22 60 22 C80 22 96 38 96 64"
          stroke="#252321"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <rect x="14" y="56" width="20" height="36" rx="10" fill="#252321" />
        <rect x="86" y="56" width="20" height="36" rx="10" fill="#252321" />
      </g>
      {/* Headband */}
      <path
        d="M24 64 C24 38 40 22 60 22 C80 22 96 38 96 64"
        stroke="#252321"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M24 64 C24 38 40 22 60 22 C80 22 96 38 96 64"
        stroke="#D5EDF0"
        strokeWidth="7"
        strokeLinecap="round"
      />
      {/* Left Earcup */}
      <rect
        x="14"
        y="54"
        width="20"
        height="38"
        rx="10"
        fill="#F5CFDB"
        stroke="#252321"
        strokeWidth="2.5"
      />
      <rect
        x="26"
        y="59"
        width="8"
        height="28"
        rx="4"
        fill="#FFF0A6"
        stroke="#252321"
        strokeWidth="2"
      />
      {/* Right Earcup */}
      <rect
        x="86"
        y="54"
        width="20"
        height="38"
        rx="10"
        fill="#F5CFDB"
        stroke="#252321"
        strokeWidth="2.5"
      />
      <rect
        x="86"
        y="59"
        width="8"
        height="28"
        rx="4"
        fill="#FFF0A6"
        stroke="#252321"
        strokeWidth="2"
      />
      {/* Floating music note */}
      <path
        d="M54 58 V42 L68 38 V54"
        stroke="#252321"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="51" cy="59" r="4" fill="#D6E4BD" stroke="#252321" strokeWidth="2" />
      <circle cx="65" cy="55" r="4" fill="#D6E4BD" stroke="#252321" strokeWidth="2" />
    </svg>
  );
}

export function VinylRecord({ className = "w-28 h-24" }: DecorProps) {
  return (
    <svg
      viewBox="0 0 140 112"
      fill="none"
      aria-hidden="true"
      className={`sticker-svg ${className}`}
    >
      {/* Sleeve shadow */}
      <rect x="13" y="15" width="76" height="84" rx="6" fill="#252321" />
      {/* Vinyl disc peeking right */}
      <circle
        cx="90"
        cy="54"
        r="38"
        fill="#252321"
        stroke="#252321"
        strokeWidth="2.5"
      />
      <circle cx="90" cy="54" r="29" stroke="#FAF8F0" strokeWidth="1" strokeOpacity="0.28" />
      <circle cx="90" cy="54" r="21" stroke="#FAF8F0" strokeWidth="1" strokeOpacity="0.28" />
      <circle
        cx="90"
        cy="54"
        r="13"
        fill="#F5CFDB"
        stroke="#FAF8F0"
        strokeWidth="1.5"
      />
      <circle cx="90" cy="54" r="3.5" fill="#FAF8F0" />

      {/* Record sleeve */}
      <rect
        x="10"
        y="12"
        width="76"
        height="84"
        rx="6"
        fill="#FFF0A6"
        stroke="#252321"
        strokeWidth="2.5"
      />
      <rect
        x="18"
        y="22"
        width="60"
        height="36"
        rx="4"
        fill="#D6E4BD"
        stroke="#252321"
        strokeWidth="2"
      />
      <path d="M26 70 H64" stroke="#252321" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M26 79 H50" stroke="#252321" strokeWidth="2" strokeLinecap="round" />
      <circle cx="48" cy="40" r="8" fill="#FFFFFF" stroke="#252321" strokeWidth="2" />
    </svg>
  );
}

export function FilmStrip({ className = "w-28 h-16" }: DecorProps) {
  return (
    <svg
      viewBox="0 0 144 72"
      fill="none"
      aria-hidden="true"
      className={`sticker-svg ${className}`}
    >
      <rect x="6" y="8" width="132" height="56" rx="6" fill="#252321" />
      <rect
        x="3"
        y="5"
        width="132"
        height="56"
        rx="6"
        fill="#FFFFFF"
        stroke="#252321"
        strokeWidth="2.2"
      />
      {/* Top perforations */}
      {[12, 28, 44, 60, 76, 92, 108, 122].map((x) => (
        <rect key={`t-${x}`} x={x} y="10" width="7" height="5" rx="1" fill="#252321" />
      ))}
      {/* Bottom perforations */}
      {[12, 28, 44, 60, 76, 92, 108, 122].map((x) => (
        <rect key={`b-${x}`} x={x} y="51" width="7" height="5" rx="1" fill="#252321" />
      ))}
      {/* Frames */}
      <rect x="12" y="19" width="34" height="28" rx="2" fill="#D5EDF0" stroke="#252321" strokeWidth="1.75" />
      <rect x="52" y="19" width="34" height="28" rx="2" fill="#F5CFDB" stroke="#252321" strokeWidth="1.75" />
      <rect x="92" y="19" width="34" height="28" rx="2" fill="#FFF0A6" stroke="#252321" strokeWidth="1.75" />
    </svg>
  );
}

export function GoldenStar({ className = "w-8 h-8" }: DecorProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={`sticker-svg ${className}`}
    >
      <path
        d="M21 4L25.5 14.2L36.5 15.6L28.2 23.2L30.4 34.2L21 28.8L11.6 34.2L13.8 23.2L5.5 15.6L16.5 14.2L21 4Z"
        fill="#252321"
        transform="translate(1.5, 2)"
      />
      <path
        d="M20 3L24.5 13.2L35.5 14.6L27.2 22.2L29.4 33.2L20 27.8L10.6 33.2L12.8 22.2L4.5 14.6L15.5 13.2L20 3Z"
        fill="#FFF0A6"
        stroke="#252321"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HandDrawnSparkle({ className = "w-7 h-7" }: DecorProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`sticker-svg ${className}`}
    >
      <path
        d="M18 3C19.2 12.5 23.5 16.8 33 18C23.5 19.2 19.2 23.5 18 33C16.8 23.5 12.5 19.2 3 18C12.5 16.8 16.8 12.5 18 3Z"
        fill="#F5CFDB"
        stroke="#252321"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PixelCursor({ className = "w-8 h-8" }: DecorProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={`sticker-svg ${className}`}
    >
      <path
        d="M7 4V24L12.5 18.8L16.5 27.5L20 25.8L16 17.2H23.5L7 4Z"
        fill="#252321"
        transform="translate(1.5, 1.5)"
      />
      <path
        d="M6 3V23L11.5 17.8L15.5 26.5L19 24.8L15 16.2H22.5L6 3Z"
        fill="#FFFFFF"
        stroke="#252321"
        strokeWidth="2.2"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function PixelHand({ className = "w-10 h-10" }: DecorProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`sticker-svg ${className}`}
    >
      <path
        d="M14 4H18V15H21V13H25V15H28V16H31V27C31 30 28.5 32 25 32H14C10.5 32 8 29 7 25L4.5 19C3.8 17.4 5.2 15.8 6.8 16.5L11 19V7C11 5.3 12.3 4 14 4Z"
        fill="#FFFFFF"
        stroke="#252321"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <line x1="18" y1="15" x2="18" y2="21" stroke="#252321" strokeWidth="2" />
      <line x1="23" y1="15" x2="23" y2="21" stroke="#252321" strokeWidth="2" />
      <line x1="27" y1="16" x2="27" y2="21" stroke="#252321" strokeWidth="2" />
    </svg>
  );
}

export function SpeechBubbleDots({ className = "w-12 h-10" }: DecorProps) {
  return (
    <svg
      viewBox="0 0 56 44"
      fill="none"
      aria-hidden="true"
      className={`sticker-svg ${className}`}
    >
      <path
        d="M10 6H46C49.3 6 52 8.7 52 12V28C52 31.3 49.3 34 46 34H22L13 41V34H10C6.7 34 4 31.3 4 28V12C4 8.7 6.7 6 10 6Z"
        fill="#252321"
        transform="translate(2, 2)"
      />
      <path
        d="M9 5H45C48.3 5 51 7.7 51 11V27C51 30.3 48.3 33 45 33H21L12 40V33H9C5.7 33 3 30.3 3 27V11C3 7.7 5.7 5 9 5Z"
        fill="#FFFFFF"
        stroke="#252321"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="19" cy="19" r="2.2" fill="#252321" />
      <circle cx="27" cy="19" r="2.2" fill="#252321" />
      <circle cx="35" cy="19" r="2.2" fill="#252321" />
    </svg>
  );
}
