import SplitReveal from "@/components/SplitReveal";
import Reveal from "@/components/Reveal";
import styles from "./page.module.css";

export const metadata = {
  title: "Insights",
  description: "Guides and updates on starting, managing and scaling a business in India.",
};

const PLACEHOLDER_POSTS = [
  { tag: "Start", title: "Private Limited vs LLP: which structure fits your startup?", read: "6 min read" },
  { tag: "Manage", title: "A founder's guide to GST compliance deadlines", read: "5 min read" },
  { tag: "Scale", title: "What investors actually look for in a due diligence pack", read: "7 min read" },
  { tag: "Manage", title: "Virtual CFO vs in-house: when to make the switch", read: "4 min read" },
  { tag: "Start", title: "DPIIT recognition: benefits most founders miss", read: "5 min read" },
  { tag: "Scale", title: "Reading a term sheet before you sign it", read: "8 min read" },
];

export default function InsightsPage() {
  return (
    <section className={styles.section}>
      <div className="vb-container">
        <p className="vb-eyebrow">Insights</p>
        <SplitReveal as="h1" className={styles.heading} type="lines">
          Guides for founders, at every stage.
        </SplitReveal>
        <Reveal as="p" className={styles.sub} delay={0.12}>
          Placeholder articles — this section is built to grow as we publish. Structured for a CMS
          so new posts can be added without touching the design.
        </Reveal>

        <div className={styles.grid}>
          {PLACEHOLDER_POSTS.map((post, i) => (
            <Reveal as="article" className={styles.card} key={post.title} delay={(i % 3) * 0.06}>
              <span className={styles.tag}>{post.tag}</span>
              <h3>{post.title}</h3>
              <span className={styles.read}>{post.read}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
