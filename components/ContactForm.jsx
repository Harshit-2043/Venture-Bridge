"use client";

import { useState } from "react";
import styles from "./ContactForm.module.css";

const NEEDS = [
  "Starting a business",
  "Managing compliance & taxation",
  "Fundraising or valuation",
  "Something else",
];

const EMPTY = { name: "", email: "", phone: "", company: "", need: NEEDS[0], message: "" };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter a valid email address.";
  if (values.phone && !/^[0-9+\-\s()]{7,}$/.test(values.phone)) errors.phone = "Enter a valid phone number.";
  if (!values.message.trim() || values.message.trim().length < 10)
    errors.message = "Tell us a little more (at least 10 characters).";
  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const update = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  if (submitted) {
    return (
      <div className={styles.success}>
        <span className={styles.successIcon}>✓</span>
        <h3>Message sent.</h3>
        <p>Thanks for reaching out — a VentureBridge advisor will get back to you within one business day.</p>
        <button className="vb-btn vb-btn--ghost" onClick={() => { setValues(EMPTY); setSubmitted(false); }}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="name">Name</label>
          <input id="name" value={values.name} onChange={update("name")} placeholder="Your full name" />
          {errors.name && <span className={styles.error}>{errors.name}</span>}
        </div>
        <div className={styles.field}>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" value={values.email} onChange={update("email")} placeholder="you@company.com" />
          {errors.email && <span className={styles.error}>{errors.email}</span>}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="phone">Phone (optional)</label>
          <input id="phone" value={values.phone} onChange={update("phone")} placeholder="+91 98765 43210" />
          {errors.phone && <span className={styles.error}>{errors.phone}</span>}
        </div>
        <div className={styles.field}>
          <label htmlFor="company">Company (optional)</label>
          <input id="company" value={values.company} onChange={update("company")} placeholder="Company name" />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="need">What do you need help with?</label>
        <select id="need" value={values.need} onChange={update("need")}>
          {NEEDS.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          rows={5}
          value={values.message}
          onChange={update("message")}
          placeholder="Tell us a bit about your business and what you need."
        />
        {errors.message && <span className={styles.error}>{errors.message}</span>}
      </div>

      <button type="submit" className={`vb-btn vb-btn--primary ${styles.submit}`} disabled={submitting}>
        {submitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
