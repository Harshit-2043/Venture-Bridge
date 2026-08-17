"use client";

import styles from "./StageTextSwap.module.css";

/**
 * A masked (overflow: hidden) text stack — only the active stage's text can
 * ever be visible in the box. Others are pushed fully out via translateY, so
 * two stages' copy can never be simultaneously readable in the same space,
 * no matter how the transition timing lands.
 */
export default function StageTextSwap({ activeIndex, children }) {
  return (
    <div className={styles.mask}>
      {children.map((child, i) => (
        <div
          key={i}
          className={styles.slide}
          style={{
            transform: `translateY(${(i - activeIndex) * 100}%)`,
            opacity: i === activeIndex ? 1 : 0,
            transitionDelay: i === activeIndex ? "0.12s" : "0s",
          }}
          aria-hidden={i !== activeIndex}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
