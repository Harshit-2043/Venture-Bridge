"use client";

import { useId } from "react";

/**
 * Large, distinct scene compositions for Start / Manage / Scale — each stage
 * gets its own visual world (not a shared card template with a swapped icon).
 * Built from the logo's arch motif + original abstract business graphics.
 * No stock photography, no copied assets.
 */
export default function StageArt({ stage }) {
  const uid = useId().replace(/[:]/g, "");
  const g = (name) => `${name}-${uid}`;

  if (stage === "manage") {
    return (
      <svg viewBox="0 0 560 560" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
        <defs>
          <linearGradient id={g("mono")} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#0F172A" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id={g("bar")} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#0B38E9" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#0B38E9" stopOpacity="0.95" />
          </linearGradient>
          <radialGradient id={g("glow")} cx="60%" cy="20%" r="60%">
            <stop offset="0%" stopColor="#0B38E9" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#0B38E9" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="360" cy="140" r="260" fill={`url(#${g("glow")})`} />

        {/* monument arch, background */}
        <path
          d="M100 500 V300 C100 210 150 170 195 170 C240 170 290 210 290 300 V500"
          fill={`url(#${g("mono")})`}
        />

        {/* main dashboard panel */}
        <g>
          <rect x="150" y="150" width="300" height="240" rx="20" fill="#FFFFFF" stroke="#0F172A" strokeOpacity="0.08" strokeWidth="1.5" />
          <rect x="176" y="180" width="120" height="14" rx="7" fill="#0F172A" opacity="0.16" />
          <rect x="176" y="206" width="80" height="9" rx="4.5" fill="#0F172A" opacity="0.09" />

          <g>
            <rect x="176" y="250" width="34" height="90" rx="6" fill={`url(#${g("bar")})`} opacity="0.5" />
            <rect x="222" y="228" width="34" height="112" rx="6" fill={`url(#${g("bar")})`} opacity="0.7" />
            <rect x="268" y="200" width="34" height="140" rx="6" fill={`url(#${g("bar")})`} />
            <rect x="314" y="240" width="34" height="100" rx="6" fill={`url(#${g("bar")})`} opacity="0.6" />
          </g>

          <circle cx="400" cy="200" r="34" fill="none" stroke="#0F172A" strokeOpacity="0.1" strokeWidth="8" />
          <circle
            cx="400"
            cy="200"
            r="34"
            fill="none"
            stroke="#0B38E9"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="176"
            strokeDashoffset="46"
            transform="rotate(-90 400 200)"
          />
          <text x="400" y="206" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0F172A">74%</text>
        </g>

        {/* floating compliance card */}
        <g transform="translate(345 355)">
          <rect width="150" height="92" rx="16" fill="#FFFFFF" stroke="#0F172A" strokeOpacity="0.08" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="12" fill="#0B38E9" opacity="0.12" />
          <path d="M18 24l4 4 8-9" stroke="#0B38E9" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="44" y="18" width="80" height="8" rx="4" fill="#0F172A" opacity="0.14" />
          <rect x="44" y="32" width="56" height="6" rx="3" fill="#0F172A" opacity="0.08" />
          <path d="M18 58l4 4 8-9" stroke="#0B38E9" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="44" y="52" width="90" height="8" rx="4" fill="#0F172A" opacity="0.14" />
          <rect x="44" y="66" width="64" height="6" rx="3" fill="#0F172A" opacity="0.08" />
        </g>

        <circle cx="120" cy="120" r="7" fill="#0B38E9" opacity="0.35" />
        <circle cx="480" cy="440" r="5" fill="#0B38E9" opacity="0.3" />
      </svg>
    );
  }

  if (stage === "scale") {
    return (
      <svg viewBox="0 0 560 560" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
        <defs>
          <linearGradient id={g("mono2")} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#0B38E9" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#0B38E9" stopOpacity="0.16" />
          </linearGradient>
          <linearGradient id={g("bar2")} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#0B38E9" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0B38E9" stopOpacity="1" />
          </linearGradient>
          <linearGradient id={g("trail")} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0B38E9" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#0B38E9" stopOpacity="1" />
          </linearGradient>
          <radialGradient id={g("glow2")} cx="65%" cy="20%" r="65%">
            <stop offset="0%" stopColor="#0B38E9" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0B38E9" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="380" cy="140" r="280" fill={`url(#${g("glow2")})`} />

        <path
          d="M340 500 V260 C340 190 390 150 430 150 C470 150 500 190 500 260 V500"
          fill={`url(#${g("mono2")})`}
        />

        <g>
          <rect x="90" y="330" width="40" height="130" rx="8" fill={`url(#${g("bar2")})`} opacity="0.45" />
          <rect x="150" y="270" width="40" height="190" rx="8" fill={`url(#${g("bar2")})`} opacity="0.65" />
          <rect x="210" y="190" width="40" height="270" rx="8" fill={`url(#${g("bar2")})`} opacity="0.85" />
          <rect x="270" y="110" width="40" height="350" rx="8" fill={`url(#${g("bar2")})`} />
        </g>

        <path
          d="M92 320 C160 300 200 210 290 100"
          stroke={`url(#${g("trail")})`}
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />

        <g transform="translate(290 100)">
          <circle r="30" fill="#FFFFFF" stroke="#0B38E9" strokeWidth="2.5" />
          <path d="M-10 8 L-2 -4 L6 3 L14 -10" stroke="#0B38E9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M4 -12 L15 -11 L14 0" stroke="#0B38E9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>

        {/* term sheet / valuation card */}
        <g transform="translate(300 370)">
          <rect width="180" height="110" rx="18" fill="#FFFFFF" stroke="#0F172A" strokeOpacity="0.08" strokeWidth="1.5" />
          <rect x="20" y="22" width="90" height="10" rx="5" fill="#0F172A" opacity="0.16" />
          <rect x="20" y="42" width="60" height="7" rx="3.5" fill="#0F172A" opacity="0.09" />
          <text x="20" y="82" fontSize="26" fontWeight="700" fill="#0B38E9">3.2x</text>
          <text x="20" y="98" fontSize="10" fontWeight="600" fill="#0F172A" opacity="0.4" letterSpacing="0.06em">VALUATION UPLIFT</text>
        </g>

        <circle cx="440" cy="440" r="6" fill="#0B38E9" opacity="0.4" />
        <circle cx="70" cy="150" r="5" fill="#0B38E9" opacity="0.3" />
        <circle cx="500" cy="90" r="4" fill="#0B38E9" opacity="0.4" />
      </svg>
    );
  }

  // start
  return (
    <svg viewBox="0 0 560 560" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <defs>
        <linearGradient id={g("mono3")} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#0B38E9" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#0B38E9" stopOpacity="0.14" />
        </linearGradient>
        <radialGradient id={g("glow3")} cx="30%" cy="20%" r="60%">
          <stop offset="0%" stopColor="#0B38E9" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0B38E9" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="200" cy="150" r="260" fill={`url(#${g("glow3")})`} />

      <path
        d="M240 500 V300 C240 220 290 180 330 180 C370 180 420 220 420 300 V500"
        fill={`url(#${g("mono3")})`}
      />

      {/* fanned document cards: idea -> registration */}
      <g transform="translate(150 220) rotate(-8)">
        <rect width="150" height="190" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeOpacity="0.08" strokeWidth="1.5" />
        <rect x="18" y="24" width="80" height="9" rx="4.5" fill="#0F172A" opacity="0.14" />
        <rect x="18" y="44" width="110" height="6" rx="3" fill="#0F172A" opacity="0.08" />
        <rect x="18" y="58" width="90" height="6" rx="3" fill="#0F172A" opacity="0.08" />
        <rect x="18" y="90" width="114" height="1" fill="#0F172A" opacity="0.08" />
        <rect x="18" y="110" width="70" height="6" rx="3" fill="#0F172A" opacity="0.08" />
        <rect x="18" y="124" width="100" height="6" rx="3" fill="#0F172A" opacity="0.08" />
      </g>
      <g transform="translate(210 200) rotate(4)">
        <rect width="150" height="190" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeOpacity="0.1" strokeWidth="1.5" />
        <circle cx="75" cy="52" r="26" fill="#0B38E9" opacity="0.1" />
        <path d="M63 52l9 9 18-20" stroke="#0B38E9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="26" y="96" width="98" height="9" rx="4.5" fill="#0F172A" opacity="0.14" />
        <rect x="26" y="116" width="70" height="6" rx="3" fill="#0F172A" opacity="0.08" />
        <rect x="26" y="150" width="98" height="22" rx="8" fill="#0B38E9" />
        <text x="75" y="165" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">INCORPORATED</text>
      </g>

      {/* launch marker */}
      <path
        d="M420 460 C400 400 410 320 380 240"
        stroke="#0B38E9"
        strokeOpacity="0.35"
        strokeWidth="2.5"
        strokeDasharray="1 9"
        strokeLinecap="round"
        fill="none"
      />
      <g transform="translate(378 232)">
        <circle r="24" fill="#FFFFFF" stroke="#0B38E9" strokeWidth="2.5" />
        <path d="M0 10 V-10 M-7 -3 L0 -10 L7 -3" stroke="#0B38E9" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      <circle cx="90" cy="120" r="6" fill="#0B38E9" opacity="0.35" />
      <circle cx="450" cy="150" r="5" fill="#0B38E9" opacity="0.3" />
    </svg>
  );
}
