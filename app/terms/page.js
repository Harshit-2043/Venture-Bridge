export const metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <section style={{ paddingTop: "calc(84px + 90px)", paddingBottom: "120px" }}>
      <div className="vb-container" style={{ maxWidth: 720 }}>
        <p className="vb-eyebrow">Legal</p>
        <h1 style={{ marginTop: 20, fontSize: 42, fontWeight: 700, letterSpacing: "-0.02em", color: "var(--vb-navy)" }}>
          Terms of Service
        </h1>
        <p style={{ marginTop: 24, fontSize: 15.5, lineHeight: 1.7, color: "var(--vb-ink-muted)" }}>
          Placeholder page. VentureBridge&rsquo;s full terms of service will be published here.
        </p>
      </div>
    </section>
  );
}
