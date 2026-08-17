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

  useEffect(() => {
    if (!registered) {
      gsap.registerPlugin(ScrollTrigger);
      registered = true;
    }

    const ctx = gsap.context(() => {
      // Scroll-linked blur: as the hero exits, its content softens and lifts
      // away rather than cutting off hard — text clears first (foreground,
      // minimal blur budget so it's never unreadable while still legible),
      // the visual composition carries a touch more (it's decorative depth).
      gsap.to(textRef.current, {
        filter: "blur(10px)",
        opacity: 0.2,
        y: -50,
        ease: "none",
        scrollTrigger: { trigger: scopeRef.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(artRef.current, {
        filter: "blur(16px)",
        opacity: 0.25,
        y: -30,
        scale: 0.97,
        ease: "none",
        scrollTrigger: { trigger: scopeRef.current, start: "top top", end: "bottom top", scrub: true },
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
          artRef.current,
          { opacity: 0, scale: 1.06, filter: "blur(18px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.5, ease: "power3.out" },
          "-=1.1"
        );
    }, scopeRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.hero} ref={scopeRef}>
      <div className={styles.grid} data-speed="1.05" aria-hidden="true" />

      <div className={`vb-container ${styles.inner}`}>
        <div className={styles.text} ref={textRef}>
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

        <div className={styles.art} ref={artRef} aria-hidden="true">
          <HeroArt />
        </div>
      </div>

      <div className={styles.scrollCue} data-speed="1.1">
        <span />
        Scroll
      </div>
    </section>
  );
}
