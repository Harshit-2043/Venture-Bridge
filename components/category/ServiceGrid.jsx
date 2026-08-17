import Link from "next/link";
import Reveal from "@/components/Reveal";
import styles from "./ServiceGrid.module.css";

export default function ServiceGrid({ category }) {
  return (
    <section className={styles.section}>
      <div className="vb-container">
        <div className={styles.grid}>
          {category.services.map((service, i) => (
            <Reveal
              as="div"
              key={service.slug}
              delay={(i % 3) * 0.06}
              start="top 92%"
            >
              <Link href={`/${category.slug}/${service.slug}`} className={styles.card}>
                <span className={styles.cardIndex}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className={styles.cardTitle}>{service.name}</h3>
                <p className={styles.cardDetail}>{service.detail}</p>
                <span className={styles.cardArrow} aria-hidden="true">
                  →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
