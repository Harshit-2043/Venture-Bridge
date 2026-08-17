"use client";

import styles from "./StageTextSwap.module.css";

/**
 * A masked text stack for the Start / Manage / Scale copy. Purely
 * structural — the parent (JourneyStory) drives each slide's blur/opacity
 * directly via `slidesRef`, in the same scrubbed ScrollTrigger onUpdate that
 * already drives the stage visuals, so the text rack-focuses in sync with
 * scroll progress rather than on a fixed-duration timer.
 */
export default function StageTextSwap({ activeIndex, slidesRef, children }) {
  return (
    <div className={styles.mask}>
      {children.map((child, i) => (
        <div
          key={i}
          ref={(el) => {
            if (slidesRef) slidesRef.current[i] = el;
          }}
          className={styles.slide}
          data-slide-index={i}
          aria-hidden={i !== activeIndex}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
