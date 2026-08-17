"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Hero.module.css";
import SplitReveal from "@/components/SplitReveal";
import HeroArt from "@/components/art/HeroArt";

let registered = false;

export default function Hero() {
  const scopeRef = useRef(null);
  const textRef = useRef(null);
  const artRef = useRef(null);
  const backRef = useRef(null);
  const midRef = useRef(null);
  const frontRef = useRef(null);

  useEffect(() => {
    if (!registered) {
      gsap.registerPlugin(ScrollTrigger);
      registered = true;
    }

    const ctx = gsap.context(() => {
      // --- Load-in: depth-ordered. Background carries the most blur/scale,
      // the foreground story cards arrive last and sharp. ---
      const tl = gsap.timeline({ delay: 0.1 });
      tl.fromTo(
        `.${styles.eyebrow}`,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }
      )
        .fromTo(
          `.${styles.sub}`,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
          "-=0.35"
        )
        .fromTo(
          `.${styles.actions} > *`,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" },
          "-=0.55"
        )
        .fromTo(
          `.${styles.stat}`,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" },
          "-=0.55"
        )
        .fromTo(
          backRef.current,
          { opacity: 0, scale: 1.12, filter: "blur(18px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.6, ease: "power3.out" },
          "-=1.3"
        )
        .fromTo(
          midRef.current,
          { opacity: 0, scale: 1.06, filter: "blur(9px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.3, ease: "power3.out" },
          "-=1.2"
        )
        .fromTo(
          frontRef.current?.children || [],
          { opacity: 0, y: 22, filter: "blur(3px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.9, stagger: 0.1, ease: "power3.out" },
          "-=0.9"
        );

      // --- Scroll-out: typography and visual move independently, text
      // staying legible longer than the decorative art. Deliberately created
      // only once the entrance timeline finishes (onComplete below), not
      // alongside it — a scrubbed ScrollTrigger renders itself immediately on
      // creation, which would otherwise fight the still-running entrance
      // tween for control of the same properties on the same elements and
      // freeze things mid-fade. ---
      tl.eventCallback("onComplete", () => {
        const exit = { trigger: scopeRef.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to(textRef.current, { y: -40, opacity: 0.25, filter: "blur(4px)", ease: "none", scrollTrigger: exit });
        gsap.to(frontRef.current, { y: -20, opacity: 0.35, filter: "blur(2px)", ease: "none", scrollTrigger: exit });
        gsap.to(midRef.current, { y: -60, opacity: 0.3, ease: "none", scrollTrigger: exit });
        gsap.to(backRef.current, { y: -90, scale: 0.94, filter: "blur(10px)", opacity: 0.4, ease: "none", scrollTrigger: exit });
      });
    }, scopeRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.hero} ref={scopeRef}>
      <div className={styles.grid} aria-hidden="true" />

      <div className={`vb-container ${styles.inner}`}>
        <div className={styles.text} ref={textRef}>
          <p className={`vb-eyebrow ${styles.eyebrow}`}>VentureBridge — Business Advisory</p>

          <SplitReveal as="h1" className={styles.headline} type="lines" delay={0.05}>
            From idea to impact.
          </SplitReveal>

          <p className={styles.sub}>
            One partner from incorporation to compliance to your next round of capital.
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
              <span className={styles.statLabel}>Stages — Start, Manage, Scale</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>40+</span>
              <span className={styles.statLabel}>Services under one roof</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>1</span>
              <span className={styles.statLabel}>Team, start to scale</span>
            </div>
          </div>
        </div>

        <div className={styles.art} ref={artRef} aria-hidden="true">
          <HeroArt layerRefs={{ back: backRef, mid: midRef, front: frontRef }} />
        </div>
      </div>

      <div className={styles.scrollCue}>
        <span />
        Scroll
      </div>
    </section>
  );
}
