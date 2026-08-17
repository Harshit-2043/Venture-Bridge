"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Hero.module.css";
import SplitReveal from "@/components/SplitReveal";

let registered = false;

export default function Hero() {
  const scopeRef = useRef(null);
  const innerRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    if (!registered) {
      gsap.registerPlugin(ScrollTrigger);
      registered = true;
    }

    const ctx = gsap.context(() => {
      // Scroll-linked blur: as the hero exits, its content softens and lifts away
      // rather than just cutting off — the "blur transitions" premium scroll cue.
      gsap.to(innerRef.current, {
        filter: "blur(14px)",
        opacity: 0.15,
        y: -70,
        scale: 0.96,
        ease: "none",
        scrollTrigger: {
          trigger: scopeRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(bgRef.current, {
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: scopeRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      const tl = gsap.timeline({ delay: 0.15 });
      tl.fromTo(
        `.${styles.eyebrow}`,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }
      )
        .fromTo(
          `.${styles.sub}`,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
          "-=0.3"
        )
        .fromTo(
          `.${styles.actions} > *`,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" },
          "-=0.5"
        )
        .fromTo(
          `.${styles.stat}`,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" },
          "-=0.5"
        )
        .fromTo(
          `.${styles.arch}`,
          { opacity: 0, scaleY: 0.7, transformOrigin: "bottom" },
          { opacity: 1, scaleY: 1, duration: 1.4, stagger: 0.06, ease: "power4.out" },
          "-=1.1"
        );
    }, scopeRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.hero} ref={scopeRef}>
      <div className={styles.bg} aria-hidden="true" ref={bgRef}>
        <div className={styles.archRow} data-speed="0.85">
          {Array.from({ length: 7 }).map((_, i) => (
            <span className={styles.arch} key={i} style={{ "--i": i }} />
          ))}
        </div>
        <div className={styles.grid} data-speed="1.05" />
        <div className={styles.glow} data-speed="0.7" />
      </div>

      <div className={`vb-container ${styles.inner}`} ref={innerRef}>
        <p className={`vb-eyebrow ${styles.eyebrow}`}>VentureBridge — Business Advisory</p>

        <SplitReveal as="h1" className={styles.headline} type="lines" delay={0.05}>
          From idea to impact.
        </SplitReveal>

        <p className={styles.sub}>
          VentureBridge helps founders start, manage and scale their businesses —
          one bridge from incorporation to compliance to your next round of capital.
        </p>

        <div className={styles.actions}>
          <Link href="/contact" className="vb-btn vb-btn--primary">
            Talk to an Expert
          </Link>
          <Link href="/start" className="vb-btn vb-btn--ghost">
            Explore Services
          </Link>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>3</span>
            <span className={styles.statLabel}>Stages of support — Start, Manage, Scale</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>40+</span>
            <span className={styles.statLabel}>Services under one roof</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>1</span>
            <span className={styles.statLabel}>Team, from paperwork to capital</span>
          </div>
        </div>
      </div>

      <div className={styles.scrollCue} data-speed="1.1">
        <span />
        Scroll
      </div>
    </section>
  );
}
