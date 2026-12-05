"use client";

import { motion, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import { useEffect } from "react";

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const hash = a.getAttribute("href")!;
      if (hash.length < 2) return;
      const el = document.querySelector(hash);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: -90 });
      }
    };
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(id);
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);
  return null;
}

export function Reveal({
  children,
  delay = 0,
  y = 40,
  className,
  rotate = 0,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  rotate?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y, rotate }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Pop({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.span
      className={className}
      style={{ display: "inline-block" }}
      initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 260, damping: 14, delay }}
    >
      {children}
    </motion.span>
  );
}

export function FloatSticker({
  src,
  alt = "",
  style,
  className = "",
  delay = 0,
  amp = 12,
  spin = 6,
}: {
  src: string;
  alt?: string;
  style?: React.CSSProperties;
  className?: string;
  delay?: number;
  amp?: number;
  spin?: number;
}) {
  return (
    <motion.img
      src={src}
      alt={alt}
      className={`sticker ${className}`}
      style={style}
      initial={{ opacity: 0, scale: 0.3, rotate: -30 }}
      animate={{ opacity: 1, scale: 1, rotate: [0, spin, 0], y: [0, -amp, 0] }}
      transition={{
        opacity: { duration: 0.4, delay },
        scale: { type: "spring", stiffness: 200, damping: 12, delay },
        rotate: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: delay + 0.6 },
        y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: delay + 0.6 },
      }}
      draggable={false}
    />
  );
}
