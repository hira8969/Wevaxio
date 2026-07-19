import React from "react";

// Actual uploaded Wevaxio logo (transparent background, high resolution).
const LOGO_URL = "/wevaxio-logo.png";

// Full wordmark using the raw uploaded logo image (transparent PNG).
export const LogoWordmark = ({ className = "", size = 40 }) => (
  <span className={`inline-flex items-center ${className}`}>
    <img
      src={LOGO_URL}
      alt="Wevaxio"
      style={{ height: size, width: "auto" }}
      className="block select-none"
      draggable="false"
    />
  </span>
);

// On-dark variant: rendered as styled text so we can control colour precisely
// (no opaque PNG bg issues). The "X" is painted with the brand gradient.
export const LogoWordmarkOnDark = ({
  className = "",
  size = 28,
}) => (
  <span
    className={`inline-flex items-center gap-2.5 select-none ${className}`}
    aria-label="Wevaxio"
  >
    <LogoMarkOnDark size={size * 1.1} />
    <span
      className="font-display font-semibold tracking-tight text-white leading-none"
      style={{ fontSize: size }}
    >
      weva
      <span className="text-gradient-brand">x</span>
      io
    </span>
  </span>
);

// All-white variant, used on brand-orange backgrounds (business card, gradient banners).
// Every glyph is solid white so it reads clearly against orange/red.
export const LogoWordmarkWhite = ({
  className = "",
  size = 24,
}) => (
  <span
    className={`inline-flex items-center gap-2 select-none ${className}`}
    aria-label="Wevaxio"
  >
    <svg
      width={size * 1.1}
      height={size * 1.1}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6 12 L20 54 L32 24 L44 54 L58 12"
        stroke="#ffffff"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M38 6 L48 16"
        stroke="#ffffff"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
    <span
      className="font-display font-semibold tracking-tight text-white leading-none"
      style={{ fontSize: size }}
    >
      weva<span className="italic font-serif-editorial">x</span>io
    </span>
  </span>
);

// Compact geometric "W×" mark reproduced inline as SVG for dark-mode use
// (footer, business card overlay, favicon-style spots).
export const LogoMarkOnDark = ({ className = "", size = 32 }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="wvxOnDark" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FF8A2A" />
        <stop offset="0.55" stopColor="#FF5100" />
        <stop offset="1" stopColor="#FF2A2A" />
      </linearGradient>
    </defs>
    {/* Curved "W" ribbon */}
    <path
      d="M6 12 L20 54 L32 24 L44 54 L58 12"
      stroke="url(#wvxOnDark)"
      strokeWidth="8"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    {/* Slanted × slash accent (upper right corner of the mark) */}
    <path
      d="M38 6 L48 16"
      stroke="url(#wvxOnDark)"
      strokeWidth="6"
      strokeLinecap="round"
    />
  </svg>
);

// Legacy alias — some sections still import LogoMark. Point it at the on-dark version
// which works on both dark and light surfaces because it's pure gradient strokes.
export const LogoMark = LogoMarkOnDark;

export default LogoWordmark;
