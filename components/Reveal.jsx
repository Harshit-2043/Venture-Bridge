"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

const VARIANTS = {
  up: { y: 46, opacity: 0, filter: "blur(6px)" },
  fade: { opacity: 0 },
  scale: { scale: 0.94, opacity: 0, filter: "blur(4px)" },
  left: { x: -40, opacity: 0 },
  right: { x: 40, opacity: 0 },
};

export default function Reveal({
  as: Tag = "div",
  children,
  variant = "up",
  delay = 0,
  duration = 1.1,
  className,
  start = "top 85%",
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    if (!registered) {
      gsap.registerPlugin(ScrollTrigger);
      registered = true;
    }
    const el = ref.current;
    if (!el) return;

    const from = VARIANTS[variant] || VARIANTS.up;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        from,
        {
          y: 0,
          x: 0,
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: "play none none reverse",
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [variant, delay, duration, start]);

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
