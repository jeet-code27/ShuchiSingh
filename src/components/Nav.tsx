"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { NAV } from "@/data/content";
import { Btn } from "./Icons";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <nav className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`} aria-label="Main">
        <div className="wrap nav__inner">
          <a href="#top" className="logo" aria-label="Shuchi Singh home">
            shuchi<span className="logo__dot" />
          </a>
          <div className="nav__links">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} className="nav__link">
                {n.label}
              </a>
            ))}
            <Btn href="#contact" variant="btn--sm">
              Book a call
            </Btn>
          </div>
          <div className="nav__spacer" />
          <button className="nav__burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span />
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            className="mnav"
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.97 }}
            transition={{ duration: 0.25 }}
          >
            {NAV.map((n) => (
              <a key={n.label} href={n.href} onClick={() => setOpen(false)}>
                {n.label}
              </a>
            ))}
            <div style={{ padding: "10px 6px 4px" }} onClick={() => setOpen(false)}>
              <Btn href="#contact">Book a call</Btn>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
