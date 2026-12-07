"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FLIPS, REVIEWS } from "@/data/content";
import { ArrowSide, Plus } from "./Icons";

type Item = { chip?: string; title: string; text: string; tags?: string[] };

export function Accordion({ items, className = "" }: { items: Item[]; className?: string }) {
  const [open, setOpen] = useState(0);
  return (
    <div className={`acc ${className}`}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.title} className={`acc__item ${isOpen ? "is-open" : ""}`}>
            <button className="acc__btn" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
              {it.chip && <span className="acc__chip">{it.chip}</span>}
              <span className="acc__title">{it.title}</span>
              <span className="acc__ico">
                <Plus />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  className="acc__panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <div className="acc__inner">
                    <p>{it.text}</p>
                    {it.tags && (
                      <div className="tags">
                        {it.tags.map((t) => (
                          <span key={t} className="tag">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function ReviewsBlock({ intro }: { intro: React.ReactNode }) {
  const [i, setI] = useState(0);
  const n = REVIEWS.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % n), 6000);
    return () => clearInterval(id);
  }, [n, i]);

  return (
    <div className="wrap reviews__grid">
      <div>
        {intro}
        <div className="arrows" style={{ marginTop: 36 }}>
          <button className="arrow" aria-label="Previous review" onClick={() => go(-1)}>
            <ArrowSide dir="left" />
          </button>
          <button className="arrow" aria-label="Next review" onClick={() => go(1)}>
            <ArrowSide />
          </button>
          <span className="arrows__count">
            {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </span>
        </div>
      </div>
      <div className="deck">
        {REVIEWS.map((r, k) => {
          const pos = (k - i + n) % n; // 0 = front
          if (pos > 2) return null;
          return (
            <motion.figure
              key={r.name + k}
              className={`quote tone-${r.tone}`}
              animate={{
                x: pos * 18,
                y: pos * 18,
                rotate: pos === 0 ? -1.5 : pos * 2.5,
                scale: 1 - pos * 0.03,
                zIndex: 10 - pos,
                opacity: pos === 0 ? 1 : 0.95,
              }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              drag={pos === 0 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) go(1);
                else if (info.offset.x > 80) go(-1);
              }}
              style={{ cursor: pos === 0 ? "grab" : "default" }}
            >
              <span className="quote__badge">{r.badge}</span>
              <blockquote>“{r.quote}”</blockquote>
              <figcaption className="quote__who">
                <img src={r.avatar} alt="" />
                <div>
                  <b>{r.name}</b>
                  <span>{r.role}</span>
                </div>
              </figcaption>
            </motion.figure>
          );
        })}
      </div>
    </div>
  );
}


export function FitFlips({ head }: { head: React.ReactNode }) {
  const [after, setAfter] = useState(false);
  const flipsRef = useRef<HTMLDivElement>(null);
  const inView = useInView(flipsRef, { once: true, amount: 0.45 });
  const touched = useRef(false);

  // Flip to "After" by itself once the cards come into view (unless the visitor already used the switch).
  useEffect(() => {
    if (!inView || touched.current) return;
    const id = setTimeout(() => {
      if (!touched.current) setAfter(true);
    }, 900);
    return () => clearTimeout(id);
  }, [inView]);

  const choose = (v: boolean) => {
    touched.current = true;
    setAfter(v);
  };

  return (
    <div className="wrap">
      <div className="sec__head">
        {head}
        <div className="sec__aside">
          <p className="lede">
            These are the things I hear most often, from founders, marketing teams, aspiring authors and event organisers. Flip the switch to see where we can
            get to, together.
          </p>
          <div className="mode" role="tablist" aria-label="Show before or after">
            {["Before", "After"].map((l, i) => {
              const on = after === (i === 1);
              return (
                <button key={l} role="tab" aria-selected={on} className={`mode__tab ${on ? "is-on" : ""}`} onClick={() => choose(i === 1)}>
                  {on && <motion.span layoutId="fit-pill" className="mode__pill" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                  {l === "After" ? "After working together" : l}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <div ref={flipsRef} className={`flips ${after ? "is-after" : ""}`}>
        {FLIPS.map((f, i) => (
          <article key={i} className="flip" tabIndex={0} style={{ transitionDelay: `${i * 70}ms` }}>
            <div className="flip__in" style={{ transitionDelay: `${i * 70}ms` }}>
              <div className="flip__face flip__face--front">
                <div className="flip__top">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span className="flip__tag">Before</span>
                </div>
                <p>{f.before}</p>
                <span className="flip__emoji" aria-hidden="true">{f.icon}</span>
              </div>
              <div className={`flip__face flip__face--back tone-${f.tone}`}>
                <div className="flip__top">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span className="flip__tag flip__tag--ink">After</span>
                </div>
                <p>{f.after}</p>
                <b className="flip__label">{f.label}</b>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
