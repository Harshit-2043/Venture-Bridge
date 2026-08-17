"use client";

import { useState } from "react";
import styles from "./ServiceDetail.module.css";

export default function FaqAccordion({ faqs }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div>
      {faqs.map((faq, i) => {
        const isOpen = openIndex === i;
        return (
          <div className={styles.faqItem} key={faq.q}>
            <button
              className={styles.faqButton}
              onClick={() => setOpenIndex(isOpen ? -1 : i)}
              aria-expanded={isOpen}
            >
              {faq.q}
              <span
                className={styles.faqIcon}
                style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}
              >
                +
              </span>
            </button>
            <div className={styles.faqAnswer} style={{ maxHeight: isOpen ? "300px" : "0px" }}>
              <p>{faq.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
