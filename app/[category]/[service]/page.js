import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORY_ORDER, CATEGORIES, findService, buildServiceContent } from "@/lib/services";
import SplitReveal from "@/components/SplitReveal";
import Reveal from "@/components/Reveal";
import FaqAccordion from "@/components/category/FaqAccordion";
import styles from "@/components/category/ServiceDetail.module.css";

export function generateStaticParams() {
  return CATEGORY_ORDER.flatMap((category) =>
    CATEGORIES[category].services.map((service) => ({
      category,
      service: service.slug,
    }))
  );
}

export function generateMetadata({ params }) {
  const service = findService(params.category, params.service);
  if (!service) return {};
  return {
    title: service.name,
    description: service.detail,
  };
}

export default function ServicePage({ params }) {
  const service = findService(params.category, params.service);
  if (!service) notFound();

  const content = buildServiceContent(service);
  const related = service.category.services
    .filter((s) => s.slug !== service.slug)
    .slice(0, 4);

  return (
    <>
      <section className={styles.hero}>
        <div className="vb-container">
          <p className={styles.crumb}>
            <Link href={`/${service.category.slug}`}>{service.category.label}</Link>
            <span>/</span>
            <span>{service.name}</span>
          </p>
          <SplitReveal as="h1" className={styles.heading} type="lines">
            {service.name}
          </SplitReveal>
          <Reveal as="p" className={styles.detail} delay={0.15}>
            {service.detail}
          </Reveal>
          <Reveal as="div" className={styles.actions} delay={0.2}>
            <Link href="/contact" className="vb-btn vb-btn--primary">
              Talk to an Expert
            </Link>
            <Link href={`/${service.category.slug}`} className="vb-btn vb-btn--ghost">
              All {service.category.label} services
            </Link>
          </Reveal>
        </div>
      </section>

      <section className={styles.body}>
        <div className="vb-container">
          <div className={styles.layout}>
            <div>
              <Reveal as="div" className={styles.block}>
                <p className={styles.blockLabel}>Who it's for</p>
                <p className={styles.blockText}>{content.whoFor}</p>
              </Reveal>

              <Reveal as="div" className={styles.block}>
                <p className={styles.blockLabel}>What VentureBridge handles</p>
                <p className={styles.blockText}>{service.detail}</p>
              </Reveal>

              <Reveal as="div" className={styles.block}>
                <p className={styles.blockLabel}>Process</p>
                <div className={styles.processList}>
                  {content.process.map((step, i) => (
                    <div className={styles.processStep} key={step}>
                      <span className={styles.processIndex}>{String(i + 1).padStart(2, "0")}</span>
                      <span className={styles.processText}>{step}</span>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal as="div" className={styles.block}>
                <p className={styles.blockLabel}>FAQs</p>
                <FaqAccordion faqs={content.faqs} />
              </Reveal>
            </div>

            <aside className={styles.sidebar}>
              <div className={styles.sideCard}>
                <h4>Key benefits</h4>
                <ul className={styles.benefitList}>
                  {content.benefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>

              <div className={styles.ctaCard}>
                <h4 style={{ color: "white" }}>Ready to start?</h4>
                <p>Tell us about your business and we&rsquo;ll take it from there.</p>
                <Link href="/contact" className="vb-btn vb-btn--on-dark">
                  Talk to an Expert
                </Link>
              </div>

              <div className={styles.sideCard}>
                <h4>Related in {service.category.label}</h4>
                <div className={styles.related}>
                  {related.map((r) => (
                    <Link key={r.slug} href={`/${service.category.slug}/${r.slug}`}>
                      {r.name}
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
