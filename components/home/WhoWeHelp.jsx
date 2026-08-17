import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import AudienceArt from "@/components/art/AudienceArt";
import styles from "./WhoWeHelp.module.css";

const GROUPS = [
  {
    n: "01",
    type: "founders",
    title: "Founders",
    body: "Starting or building a company who'd rather focus on the business than administrative complexity.",
    points: ["Incorporation & registrations", "First-time compliance", "Founder agreements"],
  },
  {
    n: "02",
    type: "businesses",
    title: "Businesses",
    body: "Established companies and funded startups that need stronger financial, legal and operational systems.",
    points: ["Accounting & taxation", "Virtual CFO support", "Corporate compliance"],
  },
  {
    n: "03",
    type: "investors",
    title: "Investors",
    body: "Investors who need support with portfolio companies, diligence, transactions and strategic finance.",
    points: ["Due diligence", "Transaction advisory", "Portfolio compliance"],
  },
];

export default function WhoWeHelp() {
  return (
    <section id="who-we-help" className={styles.section}>
      <div className="vb-container">
        <div className={styles.head}>
          <p className="vb-eyebrow">Who We Help</p>
          <SplitReveal as="h2" className={styles.heading} type="lines">
            Built for every side of the table.
          </SplitReveal>
        </div>

        <div className={styles.grid}>
          {GROUPS.map((g, i) => (
            <Reveal as="article" className={styles.card} key={g.n} delay={i * 0.08} variant="up">
              <div className={styles.icon}>
                <AudienceArt type={g.type} />
              </div>
              <span className={styles.num}>{g.n}</span>
              <h3 className={styles.title}>{g.title}</h3>
              <p className={styles.body}>{g.body}</p>
              <ul className={styles.points}>
                {g.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
