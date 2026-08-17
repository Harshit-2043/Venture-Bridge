"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ProcessPath.module.css";

let registered = false;

/** A vertical line that draws itself in sync with scroll progress through the process list, with nodes lighting up as they pass. */
export default function ProcessPath({ steps, trigger }) {
  const pathRef = useRef(null);
  const dotsRef = useRef([]);

  useEffect(() => {
    if (!registered) {
      gsap.registerPlugin(ScrollTrigger);
      registered = true;
    }
    if (!trigger?.current) return;

    const ctx = gsap.context(() => {
      const path = pathRef.current;
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: trigger.current,
          start: "top 70%",
          end: "bottom 60%",
          scrub: 0.4,
        },
      });

      dotsRef.current.forEach((dot, i) => {
        gsap.fromTo(
          dot,
          { scale: 0.4, opacity: 0.25 },
          {
            scale: 1,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: dot,
              start: "top 65%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, trigger.current);

    return () => ctx.revert();
  }, [trigger]);

  return (
    <div className={styles.wrap} aria-hidden="true">
      <svg viewBox="0 0 2 100" preserveAspectRatio="none" className={styles.svg}>
        <line x1="1" y1="0" x2="1" y2="100" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
        <path ref={pathRef} d="M1 0 L1 100" stroke="#2f5bff" strokeWidth="2" fill="none" />
      </svg>
      <div className={styles.dots}>
        {steps.map((_, i) => (
          <span key={i} ref={(el) => (dotsRef.current[i] = el)} className={styles.dot} />
        ))}
      </div>
    </div>
  );
}
