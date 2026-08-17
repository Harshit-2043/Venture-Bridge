"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

let registered = false;

/** Word-by-word (or line-by-line) reveal for headlines. */
export default function SplitReveal({
  as: Tag = "h2",
  children,
  className,
  type = "words",
  delay = 0,
  start = "top 88%",
  trigger,
}) {
  const ref = useRef(null);

  useEffect(() => {
    if (!registered) {
      gsap.registerPlugin(ScrollTrigger, SplitText);
      registered = true;
    }
    if (!ref.current) return;

    let split;
    let ctx;
    let cancelled = false;

    // Wait for the webfont to actually be loaded before splitting into lines/words.
    // Splitting against the fallback font's metrics and then having the real
    // font swap in afterward changes line breaks — which reflows the split
    // spans and reads as the page "reloading" a moment after it appeared.
    const ready = document.fonts?.ready || Promise.resolve();
    ready.then(() => {
      if (cancelled || !ref.current) return;
      const el = ref.current;

      ctx = gsap.context(() => {
        split = new SplitText(el, {
          type,
          mask: type,
          linesClass: "vb-split-line",
          wordsClass: "vb-split-word",
        });
        const targets = type === "lines" ? split.lines : split.words;

        gsap.fromTo(
          targets,
          { y: "110%", opacity: 0 },
          {
            y: "0%",
            opacity: 1,
            duration: 1,
            delay,
            stagger: 0.045,
            ease: "power4.out",
            scrollTrigger: {
              trigger: trigger?.current || el,
              start,
              toggleActions: "play none none reverse",
            },
          }
        );
      }, el);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
      split?.revert();
    };
  }, [type, delay, start, trigger]);

  return (
    <Tag ref={ref} className={className} style={{ overflow: "hidden" }}>
      {children}
    </Tag>
  );
}
