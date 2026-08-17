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

    let cancelled = false;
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
    // final layout instead of the pre-font-swap measurements. Guarded against
    // firing after this effect instance has been cleaned up (e.g. React
    // StrictMode's dev-only double-invoke), which previously left a stray
    // "load" listener behind and double-refreshed against stale pin spacers.
    const onLoad = () => {
      if (!cancelled) ScrollTrigger.refresh();
    };
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    window.addEventListener("load", onLoad);

    return () => {
      cancelled = true;
      window.removeEventListener("load", onLoad);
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
