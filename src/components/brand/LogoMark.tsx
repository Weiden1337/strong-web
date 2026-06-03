"use client";

import { useId } from "react";

export function LogoMark({ className = "", size = 44 }: { className?: string; size?: number }) {
  const uid = useId().replace(/:/g, "");
  const edgeId = `sw-edge-${uid}`;
  const fillId = `sw-fill-${uid}`;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width={size} height={size} fill="none" className={className} aria-hidden>
      <defs>
        <linearGradient id={edgeId} x1="12" y1="8" x2="108" y2="112">
          <stop stopColor="#00F0FF" /><stop offset="0.45" stopColor="#0066FF" /><stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
        <linearGradient id={fillId} x1="30" y1="20" x2="90" y2="100">
          <stop stopColor="#00F0FF" stopOpacity="0.35" /><stop offset="1" stopColor="#6B21A8" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <path d="M60 8 L104 34 L104 86 L60 112 L16 86 L16 34 Z" stroke={`url(#${edgeId})`} strokeWidth="3.5" strokeLinejoin="round" fill={`url(#${fillId})`} />
      <path d="M78 38 C78 32 72 28 60 28 C44 28 36 36 36 46 C36 54 42 58 54 60 L66 62 C76 64 82 68 82 76 C82 86 72 92 58 92 C42 92 34 84 34 74" stroke={`url(#${edgeId})`} strokeWidth="7" strokeLinecap="round" fill="none" />
      <text x="60" y="78" textAnchor="middle" fontFamily="monospace" fontSize="16" fontWeight="700" fill="#00F0FF">{"</>"}</text>
    </svg>
  );
}
