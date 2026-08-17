"use client";

import { useId } from "react";
import styles from "./HeroArt.module.css";

/**
 * The hero's visual focal point: one large monumental arch (the logo's motif,
 * scaled up as a single piece of environmental brand art rather than a
 * repeated decorative pattern), a rising capital line, and a small collage of
 * floating cards that preview the Start / Manage / Scale narrative.
 *
 * Three depth layers, exposed via refs so the parent can drive independent
 * load-in and scroll choreography per layer (background carries the most
 * blur/parallax travel, the foreground cards stay sharp and readable).
 */
export default function HeroArt({ layerRefs }) {
  const uid = useId().replace(/[:]/g, "");
  const g = (name) => `${name}-${uid}`;

  return (
    <div className={styles.wrap}>
      <div className={styles.layerBack} ref={layerRefs?.back}>
        <svg viewBox="0 0 600 700" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
          <defs>
            <linearGradient id={g("arch")} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#0B38E9" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#0B38E9" stopOpacity="0.35" />
            </linearGradient>
            <radialGradient id={g("field")} cx="60%" cy="20%" r="60%">
              <stop offset="0%" stopColor="#0B38E9" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#0B38E9" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="360" cy="200" r="320" fill={`url(#${g("field")})`} />
          <path
            d="M120 640 V330 C120 210 190 150 255 150 C320 150 390 210 390 330 V640"
            fill={`url(#${g("arch")})`}
          />
          <path
            d="M300 640 V420 C300 350 335 310 380 310 C425 310 460 350 460 420 V640"
            fill={`url(#${g("arch")})`}
            opacity="0.4"
          />
        </svg>
      </div>

      <div className={styles.layerMid} ref={layerRefs?.mid}>
        <svg viewBox="0 0 600 700" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
          <defs>
            <linearGradient id={g("trail")} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#0B38E9" stopOpacity="0" />
              <stop offset="100%" stopColor="#0B38E9" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path
            d="M70 560 C160 540, 200 440, 280 380 C360 320, 380 220, 470 130"
            stroke={`url(#${g("trail")})`}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <line x1="70" y1="560" x2="70" y2="640" stroke="#0F172A" strokeOpacity="0.1" strokeWidth="1.5" strokeDasharray="1 7" />
          <line x1="470" y1="130" x2="470" y2="640" stroke="#0F172A" strokeOpacity="0.08" strokeWidth="1.5" strokeDasharray="1 7" />
          <circle cx="70" cy="560" r="6" fill="#0B38E9" />
        </svg>
      </div>

      <div className={styles.layerFront} data-speed="1.18" ref={layerRefs?.front}>
        <div className={`${styles.card} ${styles.cardCert}`}>
          <span className={styles.cardDot} />
          <div>
            <p className={styles.cardTitle}>Certificate of Incorporation</p>
            <p className={styles.cardSub}>Issued in 12 business days</p>
          </div>
        </div>

        <div className={`${styles.card} ${styles.cardGrowth}`}>
          <svg viewBox="0 0 120 60" className={styles.cardChart}>
            <path d="M4 46 C24 40 34 22 50 26 C66 30 76 10 116 6" stroke="#0B38E9" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </svg>
          <p className={styles.cardTitle}>Series A closed</p>
          <p className={styles.cardSub}>₹18Cr raised · 3.1x valuation</p>
        </div>

        <div className={`${styles.card} ${styles.cardCompliance}`}>
          <span className={styles.cardCheck}>✓</span>
          <p className={styles.cardSub}>Every filing, on time</p>
        </div>
      </div>
    </div>
  );
}
