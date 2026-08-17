import Link from "next/link";
import SplitReveal from "@/components/SplitReveal";
import Reveal from "@/components/Reveal";
import { CATEGORY_ORDER, CATEGORIES } from "@/lib/services";
import styles from "./CategoryHero.module.css";

export default function CategoryHero({ category }) {
  return (
    <section className={styles.hero}>
      <div className={`vb-container ${styles.inner}`}>
        <Reveal as="div" className={styles.switcher} variant="fade">
          {CATEGORY_ORDER.map((slug) => {
            const cat = CATEGORIES[slug];
            const isActive = slug === category.slug;
            return (
              <Link
                key={slug}
                href={`/${slug}`}
                className={isActive ? styles.pillActive : styles.pill}
              >
                {cat.number} {cat.label}
              </Link>
            );
          })}
        </Reveal>

        <p className={`vb-eyebrow ${styles.eyebrow}`}>{category.eyebrow}</p>
        <SplitReveal as="h1" className={styles.heading} type="lines">
          {category.heading}
        </SplitReveal>
        <Reveal as="p" className={styles.description} delay={0.15}>
          {category.description}
        </Reveal>

        <Reveal as="div" className={styles.actions} delay={0.2}>
          <Link href="/contact" className="vb-btn vb-btn--primary">
            Talk to an Expert
          </Link>
          <span className={styles.count}>{category.services.length} services</span>
        </Reveal>
      </div>
    </section>
  );
}
