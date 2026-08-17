"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./JourneyStory.module.css";
import { CATEGORY_ORDER, CATEGORIES } from "@/lib/services";

let registered = false;

export default function JourneyStory() {
  const sectionRef = useRef(null);
  const panelsRef = useRef([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!registered) {
      gsap.registerPlugin(ScrollTrigger);
      registered = true;
    }

    const section = sectionRef.current;
    const panels = panelsRef.current;
    const ctx = gsap.context(() => {
      gsap.set(panels, { autoAlpha: 0, y: 40, scale: 0.97 });
      gsap.set(panels[0], { autoAlpha: 1, y: 0, scale: 1 });

      const n = CATEGORY_ORDER.length;
      const st = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${window.innerHeight * (n - 1) * 1.15}`,
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        onUpdate: (self) => {
          const idx = Math.min(n - 1, Math.floor(self.progress * n));
          setActive(idx);
        },
      });

      panels.forEach((panel, i) => {
        if (i === 0) return;
        const start = i / n;
        const mid = (i + 0.5) / n;
        gsap
          .timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${window.innerHeight * (n - 1) * 1.15}`,
              scrub: 0.6,
            },
          })
          .fromTo(
            panel,
            { autoAlpha: 0, y: 40, scale: 0.97 },
            { autoAlpha: 1, y: 0, scale: 1, ease: "none" },
            start
          )
          .to(panels[i - 1], { autoAlpha: 0, y: -40, scale: 0.97, ease: "none" }, start);
      });

      return () => st.kill();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.section} ref={sectionRef}>
      <div className={`vb-container ${styles.inner}`}>
        <div className={styles.rail}>
          <p className="vb-eyebrow">The VentureBridge Journey</p>
          <h2 className={styles.railHeading}>One partner, every stage.</h2>
          <ol className={styles.steps}>
            {CATEGORY_ORDER.map((slug, i) => {
              const cat = CATEGORIES[slug];
              return (
                <li key={slug} className={i === active ? styles.stepActive : styles.step}>
                  <span className={styles.stepNum}>{cat.number}</span>
                  <span>{cat.label}</span>
                </li>
              );
            })}
          </ol>
        </div>

        <div className={styles.stage}>
          {CATEGORY_ORDER.map((slug, i) => {
            const cat = CATEGORIES[slug];
            return (
              <div
                key={slug}
                ref={(el) => (panelsRef.current[i] = el)}
                className={styles.panel}
                style={i === 0 ? undefined : { position: "absolute", inset: 0 }}
              >
                <span className={styles.panelNum}>{cat.number}</span>
                <h3 className={styles.panelHeading}>{cat.heading}</h3>
                <p className={styles.panelTagline}>{cat.tagline}</p>
                <ul className={styles.chips}>
                  {cat.services.slice(0, 6).map((s) => (
                    <li key={s.slug}>{s.name}</li>
                  ))}
                </ul>
                <Link href={`/${slug}`} className={`vb-btn vb-btn--primary ${styles.panelCta}`}>
                  Explore {cat.label}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
