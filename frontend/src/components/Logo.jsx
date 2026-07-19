import React from "react";

// Recreated Wevaxio inline SVG logo.
// The "X" letter (and the geometric mark) uses the orange->red brand gradient.
export const LogoMark = ({ className = "", size = 40 }) => (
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
      <linearGradient id="wvxGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FF7A00" />
        <stop offset="0.55" stopColor="#FF5100" />
        <stop offset="1" stopColor="#FF2A2A" />
      </linearGradient>
    </defs>
    {/* Stylized "W X" mark inspired by the reference logo */}
    <path
      d="M6 10 L18 54 L26 32 L34 54 L46 10"
      stroke="url(#wvxGrad)"
      strokeWidth="7.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <path
      d="M40 20 L58 44"
      stroke="url(#wvxGrad)"
      strokeWidth="7.5"
      strokeLinecap="round"
    />
    <path
      d="M58 20 L40 44"
      stroke="url(#wvxGrad)"
      strokeWidth="7.5"
      strokeLinecap="round"
      opacity="0.55"
    />
  </svg>
);

export const LogoWordmark = ({ className = "", darkText = false }) => {
  const base = darkText ? "text-white" : "text-neutral-950";
  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
    >
      <LogoMark size={34} className="shrink-0" />
      <span
        className={`font-display font-semibold text-2xl tracking-tight leading-none ${base}`}
      >
        weva
        <span className="text-gradient-brand">x</span>
        io
      </span>
    </span>
  );
};

export default LogoWordmark;
