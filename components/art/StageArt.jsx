"use client";

import { useId } from "react";

/**
 * Original, on-brand abstract compositions for the Start / Manage / Scale panels.
 * Built from the same arch motif as the VentureBridge logo — no stock imagery.
 */
export default function StageArt({ stage }) {
  const uid = useId().replace(/[:]/g, "");
  const g = (name) => `${name}-${uid}`;

  if (stage === "manage") {
    return (
      <svg viewBox="0 0 420 420" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
        <defs>
          <linearGradient id={g("panel")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0B38E9" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0B38E9" stopOpacity="0.55" />
          </linearGradient>
          <radialGradient id={g("glow")} cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#0B38E9" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0B38E9" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="210" cy="180" r="190" fill={`url(#${g("glow")})`} />
        <rect x="60" y="70" width="300" height="220" rx="22" fill="#0F172A" opacity="0.06" />
        <rect x="90" y="110" width="240" height="150" rx="16" fill="#FFFFFF" stroke="#0F172A" strokeOpacity="0.1" />
        <rect x="112" y="136" width="80" height="10" rx="5" fill="#0F172A" opacity="0.16" />
        <rect x="112" y="158" width="140" height="8" rx="4" fill="#0F172A" opacity="0.1" />
        <rect x="112" y="178" width="110" height="8" rx="4" fill="#0F172A" opacity="0.1" />
        <g>
          <rect x="112" y="206" width="30" height="34" rx="4" fill={`url(#${g("panel")})`} />
          <rect x="150" y="196" width="30" height="44" rx="4" fill={`url(#${g("panel")})`} opacity="0.85" />
          <rect x="188" y="182" width="30" height="58" rx="4" fill={`url(#${g("panel")})`} />
          <rect x="226" y="190" width="30" height="50" rx="4" fill={`url(#${g("panel")})`} opacity="0.7" />
        </g>
        <circle cx="300" cy="150" r="16" fill="#FFFFFF" stroke="#0B38E9" strokeWidth="2" />
        <path d="M293 150l5 5 10-11" stroke="#0B38E9" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <g opacity="0.5">
          <path d="M90 320 h240" stroke="#0F172A" strokeOpacity="0.08" strokeWidth="2" />
          <circle cx="105" cy="320" r="4" fill="#0B38E9" />
          <circle cx="150" cy="320" r="4" fill="#0B38E9" opacity="0.5" />
          <circle cx="195" cy="320" r="4" fill="#0B38E9" opacity="0.3" />
        </g>
      </svg>
    );
  }

  if (stage === "scale") {
    return (
      <svg viewBox="0 0 420 420" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
        <defs>
          <linearGradient id={g("bar")} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#0B38E9" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#0B38E9" stopOpacity="1" />
          </linearGradient>
          <linearGradient id={g("line")} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0B38E9" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0B38E9" stopOpacity="1" />
          </linearGradient>
          <radialGradient id={g("glow2")} cx="70%" cy="25%" r="60%">
            <stop offset="0%" stopColor="#0B38E9" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0B38E9" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="260" cy="140" r="190" fill={`url(#${g("glow2")})`} />
        <g>
          <rect x="90" y="260" width="34" height="70" rx="6" fill={`url(#${g("bar")})`} opacity="0.45" />
          <rect x="140" y="220" width="34" height="110" rx="6" fill={`url(#${g("bar")})`} opacity="0.65" />
          <rect x="190" y="170" width="34" height="160" rx="6" fill={`url(#${g("bar")})`} opacity="0.85" />
          <rect x="240" y="110" width="34" height="220" rx="6" fill={`url(#${g("bar")})`} />
        </g>
        <path
          d="M92 250 C150 230, 170 150, 258 96"
          stroke={`url(#${g("line")})`}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        <g transform="translate(258 96)">
          <circle r="20" fill="#FFFFFF" stroke="#0B38E9" strokeWidth="2" />
          <path d="M-7 5 L-1 -2 L4 2 L9 -6" stroke="#0B38E9" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M4 -8 L10 -7 L9 -1" stroke="#0B38E9" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
        <circle cx="330" cy="330" r="34" fill="#0F172A" opacity="0.05" />
        <circle cx="60" cy="90" r="20" fill="#0B38E9" opacity="0.08" />
      </svg>
    );
  }

  // start
  return (
    <svg viewBox="0 0 420 420" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <defs>
        <linearGradient id={g("arch")} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#0B38E9" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#0B38E9" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id={g("glow3")} cx="35%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#0B38E9" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0B38E9" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="170" cy="160" r="190" fill={`url(#${g("glow3")})`} />
      <g>
        <path d="M110 330 V210 C110 170 140 150 165 150 C190 150 220 170 220 210 V330" fill={`url(#${g("arch")})`} />
        <path d="M240 330 V240 C240 205 265 188 288 188 C311 188 336 205 336 240 V330" fill={`url(#${g("arch")})`} opacity="0.75" />
        <rect x="96" y="330" width="130" height="10" rx="5" fill="#0B38E9" />
        <rect x="234" y="330" width="108" height="10" rx="5" fill="#0B38E9" opacity="0.75" />
      </g>
      <g>
        <circle cx="270" cy="100" r="30" fill="#FFFFFF" stroke="#0B38E9" strokeWidth="2" />
        <path d="M270 88 v24 M258 100 h24" stroke="#0B38E9" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <circle cx="80" cy="90" r="6" fill="#0B38E9" opacity="0.4" />
      <circle cx="100" cy="70" r="4" fill="#0B38E9" opacity="0.3" />
    </svg>
  );
}
