"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import styles from "./Nav.module.css";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/start", label: "Start" },
  { href: "/manage", label: "Manage" },
  { href: "/scale", label: "Scale" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const menuRef = useRef(null);
  const linksRef = useRef([]);

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (!open) {
        setHidden(y > lastY.current && y > 140);
      }
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      gsap.set(menuRef.current, { display: "flex" });
      gsap.fromTo(
        menuRef.current,
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "power4.inOut" }
      );
      gsap.fromTo(
        linksRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.05, delay: 0.25, ease: "power3.out" }
      );
    } else if (menuRef.current) {
      gsap.to(menuRef.current, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.5,
        ease: "power3.inOut",
        onComplete: () => gsap.set(menuRef.current, { display: "none" }),
      });
    }
  }, [open]);

  return (
    <>
      <header className={`${styles.nav} ${scrolled ? styles.navScrolled : ""} ${hidden ? styles.navHidden : ""}`}>
        <div className={styles.inner}>
          <Link href="/" className={styles.logo} onClick={() => setOpen(false)}>
            <Image src="/brand/VentureBridgeIcon.png" alt="" width={30} height={30} priority />
            <span>VentureBridge</span>
          </Link>

          <nav className={styles.desktopLinks}>
            {LINKS.slice(1, -1).map((link) => (
              <Link key={link.href} href={link.href} className={styles.link}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className={styles.actions}>
            <Link href="/contact" className={`vb-btn vb-btn--primary ${styles.cta}`}>
              Talk to an Expert
            </Link>
            <button
              className={`${styles.burger} ${open ? styles.burgerOpen : ""}`}
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={styles.menu} ref={menuRef}>
        <div className={styles.menuInner}>
          <nav className={styles.menuLinks}>
            {LINKS.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                ref={(el) => (linksRef.current[i] = el)}
                className={styles.menuLink}
                onClick={() => setOpen(false)}
              >
                <span className={styles.menuLinkIndex}>0{i + 1}</span>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className={styles.menuFooter}>
            <a href="mailto:hello@venturebridge.co.in">hello@venturebridge.co.in</a>
            <div className={styles.menuSocial}>
              <a href="#">LinkedIn</a>
              <a href="#">Twitter</a>
              <a href="#">Instagram</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
