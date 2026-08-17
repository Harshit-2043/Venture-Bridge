"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./StageTextSwap.module.css";

/**
 * A masked text stack for the Start / Manage / Scale copy. Only one slide is
 * ever readable: the outgoing slide is driven fully to autoAlpha:0
 * (opacity 0 AND visibility:hidden) before the incoming slide starts
 * becoming visible — sequential, not a crossfade — so two stages' text can
 * never both be on screen at once, including under fast/skipped scroll
 * (activeIndex jumping by more than 1) or scrolling back and forth quickly.
 *
 * Driven by GSAP with explicit killTweensOf() on every index change rather
 * than CSS transitions retargeting live values, so rapid re-triggers can't
 * compound into overlapping in-flight animations.
 */
export default function StageTextSwap({ activeIndex, children }) {
  const slidesRef = useRef([]);
  const prevIndexRef = useRef(null);
  const tlRef = useRef(null);

  useEffect(() => {
    const slides = slidesRef.current;

    if (prevIndexRef.current === null) {
      // Initial mount: snap straight to the correct state, no animation,
      // no ambiguity about what should be visible.
      slides.forEach((el, i) => {
        if (!el) return;
        gsap.set(el, { autoAlpha: i === activeIndex ? 1 : 0, y: 0 });
      });
      prevIndexRef.current = activeIndex;
      return;
    }

    const prevIndex = prevIndexRef.current;
    if (prevIndex === activeIndex) return;

    tlRef.current?.kill();
    gsap.killTweensOf(slides.filter(Boolean));

    // Belt-and-suspenders: force every slide that is neither the outgoing
    // nor the incoming one fully hidden immediately. Covers the case where
    // a fast scroll skips an index (e.g. 0 -> 2) and that skipped slide was
    // left mid-transition from an earlier, interrupted update.
    const direction = activeIndex > prevIndex ? 1 : -1;
    slides.forEach((el, i) => {
      if (!el || i === activeIndex || i === prevIndex) return;
      gsap.set(el, { autoAlpha: 0, y: i < activeIndex ? -16 : 16 });
    });

    const outEl = slides[prevIndex];
    const inEl = slides[activeIndex];

    const tl = gsap.timeline();
    tlRef.current = tl;

    if (outEl) {
      tl.to(outEl, { autoAlpha: 0, y: -16 * direction, duration: 0.26, ease: "power2.in" });
    }
    if (inEl) {
      tl.fromTo(
        inEl,
        { autoAlpha: 0, y: 16 * direction },
        { autoAlpha: 1, y: 0, duration: 0.32, ease: "power2.out" },
        outEl ? ">" : 0
      );
    }

    prevIndexRef.current = activeIndex;
  }, [activeIndex]);

  return (
    <div className={styles.mask}>
      {children.map((child, i) => (
        <div
          key={i}
          ref={(el) => (slidesRef.current[i] = el)}
          className={styles.slide}
          aria-hidden={i !== activeIndex}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
