"use client";

import { useId } from "react";
import styles from "./HeroArt.module.css";

/**
 * Large layered hero composition: a bridge skyline built from the logo's arch
 * motif, a rising capital/growth line, and floating connection nodes —
 * business + growth + capital + connection, in three parallax layers.
 */
export default function HeroArt() {
  const uid = useId().replace(/[:]/g, "");
  const g = (name) => `${name}-${uid}`;

  return (
    <div className={styles.wrap}>
      <div className={styles.layerBack} data-speed="0.8">
        <svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
          <defs>
            <radialGradient id={g("field")} cx="60%" cy="35%" r="55%">
              <stop offset="0%" stopColor="#0B38E9" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#0B38E9" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="380" cy="220" r="280" fill={`url(#${g("field")})`} />
        </svg>
      </div>

      <div className={styles.layerMid} data-speed="1">
        <svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
          <defs>
            <linearGradient id={g("arch")} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#0B38E9" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#0B38E9" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          {[
            { x: 60, h: 190, o: 0.35 },
            { x: 140, h: 260, o: 0.5 },
            { x: 220, h: 340, o: 0.7 },
            { x: 300, h: 420, o: 1 },
            { x: 380, h: 340, o: 0.7 },
            { x: 460, h: 260, o: 0.5 },
            { x: 540, h: 190, o: 0.35 },
          ].map((arch, i) => (
            <path
              key={i}
              d={`M${arch.x} 560 V${560 - arch.h + 60} C${arch.x} ${560 - arch.h} ${arch.x + 30} ${
                560 - arch.h
              } ${arch.x + 30} ${560 - arch.h + 60} V560`}
              fill={`url(#${g("arch")})`}
              opacity={arch.o}
            />
          ))}
        </svg>
      </div>

      <div className={styles.layerFront} data-speed="1.25">
        <svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
          <defs>
            <linearGradient id={g("growth")} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0B38E9" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#0B38E9" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path
            d="M90 480 C180 470, 230 380, 300 340 C370 300, 400 220, 480 130"
            stroke={`url(#${g("growth")})`}
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <g transform="translate(480 130)">
            <circle r="26" fill="#FFFFFF" stroke="#0B38E9" strokeWidth="2.5" />
            <path d="M-9 6 L-1 -3 L5 3 L12 -8" stroke="#0B38E9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M4 -10 L13 -9 L12 0" stroke="#0B38E9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
          <circle cx="90" cy="480" r="8" fill="#0B38E9" />
          <circle cx="230" cy="400" r="6" fill="#0B38E9" opacity="0.7" />
          <circle cx="370" cy="260" r="6" fill="#0B38E9" opacity="0.55" />
          <line x1="90" y1="480" x2="90" y2="560" stroke="#0F172A" strokeOpacity="0.12" strokeWidth="2" strokeDasharray="2 6" />
          <line x1="480" y1="130" x2="480" y2="560" stroke="#0F172A" strokeOpacity="0.1" strokeWidth="2" strokeDasharray="2 6" />
        </svg>
      </div>
    </div>
  );
}
