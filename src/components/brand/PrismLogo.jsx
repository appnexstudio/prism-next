"use client";

import { useId } from "react";

export function PrismLogo({ size = 32 }) {
  const raw = useId();
  const gradientId = `prismGrad-${raw.replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className="shrink-0" aria-hidden>
      <polygon points="16,2 30,26 2,26" fill="none" stroke={`url(#${gradientId})`} strokeWidth="1.5" />
      <line x1="16" y1="2" x2="16" y2="26" stroke={`url(#${gradientId})`} strokeWidth="1" strokeDasharray="2,2" />
      <circle cx="16" cy="14" r="2" fill={`url(#${gradientId})`} />
      <defs>
        <linearGradient id={gradientId} x1="2" y1="2" x2="30" y2="26">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="50%" stopColor="#7FFFD4" />
          <stop offset="100%" stopColor="#FF6B9D" />
        </linearGradient>
      </defs>
    </svg>
  );
}
