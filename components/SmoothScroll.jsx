"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";

let registered = false;

export default function SmoothScroll({ children }) {
  const wrapperRef = useRef(null);
  const smootherRef = useRef(null);

  useEffect(() => {
    if (!registered) {
      gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
      registered = true;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;

    smootherRef.current = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: reduceMotion ? 0 : isCoarse ? 0.6 : 1.15,
      effects: true,
      smoothTouch: reduceMotion ? 0 : 0.1,
      normalizeScroll: true,
      ignoreMobileResize: true,
    });

    // Fonts finishing after this point (or images loading in) change layout
    // heights — refresh so pinned sections and scroll ranges line up with
    // final layout instead of the pre-font-swap measurements.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    window.addEventListener("load", () => ScrollTrigger.refresh());

    return () => {
      smootherRef.current?.kill();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div id="smooth-wrapper" ref={wrapperRef}>
      <div id="smooth-content">{children}</div>
    </div>
  );
}
