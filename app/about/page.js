import Link from "next/link";
import SplitReveal from "@/components/SplitReveal";
import Reveal from "@/components/Reveal";
import ImageReveal from "@/components/ImageReveal";
import HeroArt from "@/components/art/HeroArt";
import styles from "./page.module.css";

export const metadata = {
  title: "About",
  description: "VentureBridge exists to bridge founders from an idea to the businesses they set out to build.",
};

const VALUES = [
  { n: "01", title: "Clarity over complexity", body: "Every filing, contract and financial decision explained in plain language, not jargon." },
  { n: "02", title: "One team, every stage", body: "The same partner from your first incorporation to your first term sheet." },
  { n: "03", title: "Precision as standard", body: "Compliance and advisory work that's accurate the first time, not corrected later." },
  { n: "04", title: "Founders first", body: "Advice built around your business and its stage, not a one-size-fits-all package." },
];

const TEAM = [
  { role: "Chartered Accountants", detail: "Taxation, audit and financial compliance." },
  { role: "Company Secretaries", detail: "Corporate law and ROC compliance." },
  { role: "Legal Advisors", detail: "Contracts, structuring and dispute support." },
  { role: "Transaction Advisors", detail: "Fundraising, valuation and M&A." },
];

export default function AboutPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroArt} aria-hidden="true">
          <ImageReveal from="right">
            <HeroArt />
          </ImageReveal>
        </div>
        <div className="vb-container">
          <p className="vb-eyebrow">About VentureBridge</p>
          <SplitReveal as="h1" className={styles.heading} type="lines">
            We bridge the distance between an idea and the business it becomes.
          </SplitReveal>
          <Reveal as="p" className={styles.lede} delay={0.15}>
            VentureBridge was built on a simple observation: businesses don&rsquo;t fail for lack
            of ambition — they stall on paperwork, compliance and capital that never quite lines
            up. We exist to close that gap, one stage at a time.
          </Reveal>
        </div>
      </section>

      <section className={styles.philosophy}>
        <div className={`vb-container ${styles.philosophyGrid}`}>
          <Reveal as="div">
            <p className="vb-eyebrow">Our Philosophy</p>
            <h2 className={styles.philosophyHeading}>
              Start. Manage. Scale. In that order, without gaps.
            </h2>
          </Reveal>
          <Reveal as="div" delay={0.12}>
            <p className={styles.philosophyBody}>
              Most businesses work with a different advisor for every stage — a CA for
              incorporation, a lawyer for contracts, a banker for fundraising — and lose context
              every time they switch. VentureBridge is structured around the founder&rsquo;s
              actual journey instead: start the entity, manage its health, then scale it with
              capital and strategy — all under one roof, with one team that already knows your
              business.
            </p>
          </Reveal>
        </div>
      </section>

      <section className={styles.values}>
        <div className="vb-container">
          <p className="vb-eyebrow">How We Work</p>
          <div className={styles.valueGrid}>
            {VALUES.map((v, i) => (
              <Reveal as="div" className={styles.valueCard} key={v.n} delay={i * 0.06}>
                <span className={styles.valueNum}>{v.n}</span>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.team}>
        <div className="vb-container">
          <div className={styles.teamHead}>
            <p className="vb-eyebrow">Expertise</p>
            <h2 className={styles.teamHeading}>A full advisory bench, one point of contact.</h2>
          </div>
          <div className={styles.teamGrid}>
            {TEAM.map((t, i) => (
              <Reveal as="div" className={styles.teamCard} key={t.role} delay={i * 0.05}>
                <h3>{t.role}</h3>
                <p>{t.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={`vb-container ${styles.ctaInner}`}>
          <Reveal as="h2" className={styles.ctaHeading}>
            Want to know if we&rsquo;re the right fit?
          </Reveal>
          <Reveal as="div" delay={0.1}>
            <Link href="/contact" className="vb-btn vb-btn--primary">
              Talk to an Expert
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
