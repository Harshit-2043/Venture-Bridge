"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

/**
 * Scroll-triggered reveal for visual/illustration content: clip-path mask opens,
 * the art scales down from 108% -> 100%, and blur clears from a soft 10px -> 0.
 * One-shot (plays once per entry), not a continuous scrub — keeps it cheap.
 */
export default function ImageReveal({
  children,
  className,
  from = "left", // left | right | bottom
  delay = 0,
  start = "top 82%",
}) {
  const ref = useRef(null);

  useEffect(() => {
    if (!registered) {
      gsap.registerPlugin(ScrollTrigger);
      registered = true;
    }
    const el = ref.current;
    if (!el) return;

    const clipFrom =
      from === "left"
        ? "inset(0% 100% 0% 0%)"
        : from === "right"
        ? "inset(0% 0% 0% 100%)"
        : "inset(100% 0% 0% 0%)";

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start, toggleActions: "play none none reverse" },
      });
      tl.fromTo(
        el,
        { clipPath: clipFrom, WebkitClipPath: clipFrom },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          WebkitClipPath: "inset(0% 0% 0% 0%)",
          duration: 1.1,
          delay,
          ease: "power4.inOut",
        }
      ).fromTo(
        el.firstElementChild,
        { scale: 1.14, filter: "blur(14px)" },
        { scale: 1, filter: "blur(0px)", duration: 1.3, ease: "power3.out" },
        "<"
      );
    }, el);

    return () => ctx.revert();
  }, [from, delay, start]);

  return (
    <div ref={ref} className={className} style={{ overflow: "hidden" }}>
      <div style={{ willChange: "transform, filter" }}>{children}</div>
    </div>
  );
}
