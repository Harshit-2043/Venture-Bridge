"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./JourneyStory.module.css";
import { CATEGORY_ORDER, CATEGORIES } from "@/lib/services";
import StageArt from "@/components/art/StageArt";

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
    const n = CATEGORY_ORDER.length;

    const ctx = gsap.context(() => {
      gsap.set(panels, { autoAlpha: 0, y: 50, scale: 0.96, filter: "blur(18px)" });
      gsap.set(panels[0], { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)" });

      // One ScrollTrigger drives the whole pinned scene. Scroll position maps
      // directly to progress (scrub: true) — ScrollSmoother already supplies the
      // easing, so stacking a second scrub lag on top is what caused the
      // stuck/rubber-band feel. This keeps the user in full control of position
      // at every point, and the section releases naturally once progress hits 1.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * (n - 1) * 1.2}`,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(n - 1, Math.round(self.progress * (n - 1)));
            setActive(idx);
          },
        },
        defaults: { ease: "none" },
      });

      for (let i = 1; i < n; i++) {
        tl.to(
          panels[i - 1],
          { autoAlpha: 0, y: -50, scale: 0.96, filter: "blur(18px)" },
          i - 1
        ).fromTo(
          panels[i],
          { autoAlpha: 0, y: 50, scale: 0.96, filter: "blur(18px)" },
          { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)" },
          i - 1
        );
      }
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
                <div className={styles.panelText}>
                  <span className={styles.panelNum}>{cat.number}</span>
                  <h3 className={styles.panelHeading}>{cat.heading}</h3>
                  <p className={styles.panelTagline}>{cat.tagline}</p>
                  <ul className={styles.chips}>
                    {cat.services.slice(0, 5).map((s) => (
                      <li key={s.slug}>{s.name}</li>
                    ))}
                  </ul>
                  <Link href={`/${slug}`} className={`vb-btn vb-btn--primary ${styles.panelCta}`}>
                    Explore {cat.label}
                  </Link>
                </div>
                <div className={styles.panelArt} aria-hidden="true">
                  <StageArt stage={slug} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
