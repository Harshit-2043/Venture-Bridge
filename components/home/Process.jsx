"use client";

import { useRef } from "react";
import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import ProcessPath from "@/components/art/ProcessPath";
import styles from "./Process.module.css";

const STEPS = [
  {
    n: "01",
    title: "Tell Us What You Need",
    body: "A short conversation about where your business is today and what you're trying to solve.",
  },
  {
    n: "02",
    title: "We Understand Your Business",
    body: "Our team maps your structure, stage and goals before recommending a single filing.",
  },
  {
    n: "03",
    title: "We Build the Right Strategy",
    body: "A clear plan — what needs doing now, what can wait, and who on our team owns it.",
  },
  {
    n: "04",
    title: "Our Experts Execute",
    body: "Chartered accountants, company secretaries and advisors handle the work end to end.",
  },
  {
    n: "05",
    title: "You Keep Moving Forward",
    body: "Ongoing support as your business grows — from your next filing to your next raise.",
  },
];

export default function Process() {
  const listRef = useRef(null);

  return (
    <section className={styles.section}>
      <div className="vb-container">
        <div className={styles.head}>
          <p className="vb-eyebrow">The Process</p>
          <SplitReveal as="h2" className={styles.heading} type="lines">
            Complexity removed, step by step.
          </SplitReveal>
        </div>

        <div className={styles.list} ref={listRef}>
          <ProcessPath steps={STEPS} trigger={listRef} />
          {STEPS.map((step, i) => (
            <Reveal as="div" className={styles.row} key={step.n} delay={i * 0.04} start="top 92%">
              <span className={styles.num}>{step.n}</span>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.body}>{step.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
