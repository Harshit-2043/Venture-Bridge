"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./JourneyStory.module.css";
import { CATEGORY_ORDER, CATEGORIES } from "@/lib/services";
import StageArt from "@/components/art/StageArt";
import StageTextSwap from "@/components/art/StageTextSwap";

let registered = false;

export default function JourneyStory() {
  const sectionRef = useRef(null);
  const visualsRef = useRef([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!registered) {
      gsap.registerPlugin(ScrollTrigger);
      registered = true;
    }

    const section = sectionRef.current;
    const visuals = visualsRef.current;
    const n = CATEGORY_ORDER.length;

    const nextSection = document.getElementById("who-we-help");
    if (nextSection) {
      gsap.set(nextSection, { pointerEvents: "auto" });
    }

    const ctx = gsap.context(() => {
      gsap.set(visuals, { autoAlpha: 0, y: 34, scale: 1.03, filter: "blur(6px)" });
      gsap.set(visuals[0], { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)" });

      // Single ScrollTrigger for the whole pinned scene — scrub: true so scroll
      // position maps directly (ScrollSmoother already supplies the easing).
      // The visual choreography is sequenced (outgoing finishes leaving before
      // the incoming scene becomes dominant) rather than a straight crossfade,
      // so the two scenes never both read as "the current one" at once.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * (n - 1) * 1.3}`,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(n - 1, Math.round(self.progress * (n - 1)));
            setActive(idx);

            // The pinned scene (using ScrollSmoother's transform-based pin,
            // not position:fixed) doesn't automatically paint above later
            // in-flow siblings, so the next section can start rendering into
            // the same viewport area during the final stretch of the pin.
            // z-index (in CSS) fixes the stacking; this keeps that overlap
            // window from reading as two competing sharp text layers by
            // treating the incoming section as a soft, blurred background
            // for that stretch, then resolving it to fully sharp exactly as
            // the pin finishes and it becomes the real foreground.
            if (nextSection) {
              const tailStart = 0.82;
              const p = self.progress;
              const t = p < tailStart ? 0 : Math.min(1, (p - tailStart) / (1 - tailStart));
              const curve = Math.sin(Math.PI * t); // 0 -> 1 -> 0 across the tail
              const blur = 8 * curve;
              const opacity = 1 - 0.55 * curve;
              gsap.set(nextSection, {
                filter: `blur(${blur}px)`,
                opacity,
                pointerEvents: curve > 0.05 ? "none" : "auto",
              });
            }
          },
        },
        defaults: { ease: "power2.inOut" },
      });

      for (let i = 1; i < n; i++) {
        const seg = i - 1;
        tl.to(
          visuals[i - 1],
          { autoAlpha: 0, y: -34, scale: 0.94, filter: "blur(8px)" },
          seg
        ).fromTo(
          visuals[i],
          { autoAlpha: 0, y: 34, scale: 1.05, filter: "blur(8px)" },
          { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)" },
          seg + 0.22
        );
      }
    }, section);

    return () => {
      ctx.revert();
      if (nextSection) {
        gsap.set(nextSection, { filter: "blur(0px)", opacity: 1, pointerEvents: "auto" });
      }
    };
  }, []);

  return (
    <section className={styles.section} ref={sectionRef}>
      <div className={`vb-container ${styles.inner}`}>
        <div className={styles.rail}>
          <p className="vb-eyebrow">The VentureBridge Journey</p>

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

          <StageTextSwap activeIndex={active}>
            {CATEGORY_ORDER.map((slug) => {
              const cat = CATEGORIES[slug];
              return (
                <div key={slug} className={styles.textBlock}>
                  <h3 className={styles.heading}>{cat.heading}</h3>
                  <p className={styles.tagline}>{cat.tagline}</p>
                  <ul className={styles.list}>
                    {cat.services.slice(0, 4).map((s) => (
                      <li key={s.slug}>{s.name}</li>
                    ))}
                  </ul>
                  <Link href={`/${slug}`} className={`vb-btn vb-btn--primary ${styles.cta}`}>
                    Explore {cat.label}
                  </Link>
                </div>
              );
            })}
          </StageTextSwap>
        </div>

        <div className={styles.stage}>
          {CATEGORY_ORDER.map((slug, i) => (
            <div
              key={slug}
              ref={(el) => (visualsRef.current[i] = el)}
              className={styles.visual}
              style={i === 0 ? undefined : { position: "absolute", inset: 0 }}
            >
              <StageArt stage={slug} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
