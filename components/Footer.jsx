import Link from "next/link";
import Image from "next/image";
import styles from "./Footer.module.css";
import Reveal from "./Reveal";

const COLUMNS = [
  {
    heading: "Start",
    links: [
      { label: "Company Incorporation", href: "/start/company-incorporation" },
      { label: "Private Limited Company", href: "/start/private-limited-company" },
      { label: "GST Registration", href: "/start/gst-registration" },
      { label: "Trademark Registration", href: "/start/trademark-registration" },
      { label: "View all", href: "/start" },
    ],
  },
  {
    heading: "Manage",
    links: [
      { label: "Accounting & Bookkeeping", href: "/manage/accounting-bookkeeping" },
      { label: "Taxation", href: "/manage/taxation" },
      { label: "Virtual CFO", href: "/manage/virtual-cfo" },
      { label: "Legal Drafting", href: "/manage/legal-drafting" },
      { label: "View all", href: "/manage" },
    ],
  },
  {
    heading: "Scale",
    links: [
      { label: "Startup Fundraising", href: "/scale/startup-fundraising" },
      { label: "Valuation Advisory", href: "/scale/valuation-advisory" },
      { label: "Mergers & Acquisitions", href: "/scale/mergers-acquisitions" },
      { label: "Due Diligence", href: "/scale/due-diligence" },
      { label: "View all", href: "/scale" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Insights", href: "/insights" },
      { label: "Contact", href: "/contact" },
      { label: "Talk to an Expert", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="vb-container">
        <Reveal className={styles.cta} variant="up">
          <p className={styles.ctaEyebrow}>Ready when you are</p>
          <h2 className={styles.ctaHeading}>
            Let&rsquo;s bridge your <em>idea</em> to its next stage.
          </h2>
          <Link href="/contact" className={`vb-btn vb-btn--on-dark ${styles.ctaBtn}`}>
            Talk to an Expert
          </Link>
        </Reveal>

        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logo}>
              <Image src="/brand/VentureBridgeIcon.png" alt="" width={36} height={36} />
              <span>VentureBridge</span>
            </Link>
            <p className={styles.tagline}>Bridging Capital. Building Futures.</p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.heading} className={styles.col}>
              <h4>{col.heading}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} VentureBridge. All rights reserved.</span>
          <div className={styles.legal}>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
          <div className={styles.social}>
            <a href="#">LinkedIn</a>
            <a href="#">Twitter</a>
            <a href="#">Instagram</a>
          </div>
        </div>

        <div className={styles.wordmark} aria-hidden="true">
          VentureBridge
        </div>
      </div>
    </footer>
  );
}
