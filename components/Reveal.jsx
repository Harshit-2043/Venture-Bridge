"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

const VARIANTS = {
  up: { y: 54, opacity: 0, filter: "blur(14px)" },
  fade: { opacity: 0, filter: "blur(10px)" },
  scale: { scale: 0.92, opacity: 0, filter: "blur(16px)" },
  left: { x: -40, opacity: 0, filter: "blur(10px)" },
  right: { x: 40, opacity: 0, filter: "blur(10px)" },
};

export default function Reveal({
  as: Tag = "div",
  children,
  variant = "up",
  delay = 0,
  duration = 1.3,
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
