import ContactForm from "@/components/ContactForm";
import SplitReveal from "@/components/SplitReveal";
import Reveal from "@/components/Reveal";
import styles from "./page.module.css";

export const metadata = {
  title: "Talk to an Expert",
  description: "Get in touch with VentureBridge to start, manage or scale your business.",
};

export default function ContactPage() {
  return (
    <section className={styles.section}>
      <div className={`vb-container ${styles.grid}`}>
        <div className={styles.intro}>
          <p className="vb-eyebrow">Talk to an Expert</p>
          <SplitReveal as="h1" className={styles.heading} type="lines">
            Let&rsquo;s find the right next step for your business.
          </SplitReveal>
          <Reveal as="p" className={styles.sub} delay={0.15}>
            Whether you&rsquo;re incorporating your first company, cleaning up compliance, or
            preparing for a raise — tell us where you are and we&rsquo;ll take it from there.
          </Reveal>

          <Reveal as="div" className={styles.details} delay={0.2}>
            <div>
              <span className={styles.detailLabel}>Email</span>
              <a href="mailto:hello@venturebridge.co.in">hello@venturebridge.co.in</a>
            </div>
            <div>
              <span className={styles.detailLabel}>Phone</span>
              <a href="tel:+910000000000">+91 [phone number]</a>
            </div>
            <div>
              <span className={styles.detailLabel}>Office</span>
              <span>[Office address], India</span>
            </div>
          </Reveal>
        </div>

        <Reveal as="div" className={styles.formCard} variant="scale" delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
