import Reveal from "@/components/Reveal";
import styles from "./Trust.module.css";

const STATS = [
  { value: "[X]+", label: "Businesses supported" },
  { value: "[X]+", label: "Years of combined expertise" },
  { value: "[X]+", label: "Successful fundraises advised" },
  { value: "[X]+", label: "Compliance filings managed" },
];

const LOGO_PLACEHOLDERS = Array.from({ length: 8 }, (_, i) => `Client ${i + 1}`);

export default function Trust() {
  return (
    <section className={styles.section}>
      <div className="vb-container">
        <Reveal as="div" className={styles.stats} variant="fade">
          {STATS.map((s) => (
            <div className={styles.stat} key={s.label}>
              <span className={styles.value}>{s.value}</span>
              <span className={styles.label}>{s.label}</span>
            </div>
          ))}
        </Reveal>
        <p className={styles.note}>Placeholder figures — replace with verified VentureBridge metrics.</p>
      </div>

      <div className={styles.marqueeWrap}>
        <div className={styles.marquee}>
          {[...LOGO_PLACEHOLDERS, ...LOGO_PLACEHOLDERS].map((name, i) => (
            <span className={styles.logo} key={`${name}-${i}`}>
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
