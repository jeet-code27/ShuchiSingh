"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Btn, Arrow } from "./Icons";
import { FloatSticker } from "./Motion";

const TABS = [
  {
    label: "For brands",
    text: "Brand strategy, positioning and creative direction backed by two decades of building brands and leading marketing teams.",
    cta: { label: "Work with me", href: "#contact" },
    link: { label: "See consulting", href: "#services" },
  },
  {
    label: "For authors",
    text: "One-on-one mentorship to help you take your book from an idea to a manuscript and navigate the world of publishing.",
    cta: { label: "Work with me", href: "#contact" },
    link: { label: "Author mentorship", href: "#mentorship" },
  },
  {
    label: "For events",
    text: "Keynotes, panel discussions and workshops on branding, creativity, writing, workplace burnout and the psychology of modern living.",
    cta: { label: "Invite me to speak", href: "#contact" },
    link: { label: "Speaking topics", href: "#speaking" },
  },
  {
    label: "For readers",
    text: "Fiction, non-fiction, poetry and everything in between. Stories about being human.",
    cta: { label: "Shop the books", href: "#books" },
    link: { label: "New release", href: "#new-release" },
  },
];

const BACK = "Stories";
const FRONT = "That matter.";

export default function Hero() {
  const [tab, setTab] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const backY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const winY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const frontY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  const t = TABS[tab];

  return (
    <header className="hero" id="top" ref={ref}>
      <div className="hero__grid" />
      <h1 className="sr-only">Shuchi Singh: stories that matter. Author, brand strategist and speaker.</h1>

      <motion.div className="hero__back" aria-hidden="true" style={{ y: backY }}>
        {BACK.split("").map((c, i) => (
          <motion.span
            key={i}
            className="ch"
            initial={{ y: "105%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.05 * i, ease: [0.2, 0.9, 0.2, 1] }}
          >
            {c}
          </motion.span>
        ))}
      </motion.div>

      <motion.figure
        className="hero__window hero__window--photo"
        style={{ y: winY, transformOrigin: "50% 100%" }}
        initial={{ scaleY: 0.4, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 1.1, delay: 0.25, ease: [0.2, 0.9, 0.2, 1] }}
      >
        <img src="/people/shuchi-speaker.webp" alt="Shuchi Singh, author, brand strategist and speaker" />
      </motion.figure>

      <motion.div
        className="hero__front"
        aria-hidden="true"
        style={{ y: frontY }}
        initial={{ scale: 0.6, opacity: 0, rotate: -6 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 180, damping: 13, delay: 0.75 }}
      >
        {FRONT}
      </motion.div>

      <FloatSticker
        src="/stickers/megaphone-hot.webp"
        alt="Pink megaphone sticker"
        style={{ right: "3.5%", top: 186, width: "min(15vw, 213px)" }}
        delay={0.9}
        className="sticker--hide-m"
      />
      <FloatSticker
        src="/stickers/star.webp"
        alt="Lime starburst sticker"
        style={{ left: "6.4%", top: 194, width: "min(11vw, 156px)" }}
        delay={1}
        amp={10}
        spin={-10}
      />
      <FloatSticker
        src="/stickers/heart.webp"
        alt="Pastel heart sticker"
        style={{ left: "27%", top: "46%", width: "min(7vw, 100px)" }}
        delay={1.15}
        amp={8}
        className="sticker--hide-m"
      />
      <FloatSticker
        src="/stickers/smiley.webp"
        alt="Blue smiley sticker"
        style={{ right: "25%", top: "58%", width: "min(6.5vw, 92px)" }}
        delay={1.3}
        amp={9}
        spin={12}
        className="sticker--hide-m"
      />

      <motion.div
        className="hero__copy"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
      >
        <span className="eyebrow">Author + brand strategist + speaker</span>
        <p className="hero__intro">
          Two decades of building brands, writing books and understanding what makes people connect with a story.
        </p>
        <div className="mode" role="tablist" aria-label="How can Shuchi help?">
          {TABS.map((x, i) => (
            <button
              key={x.label}
              role="tab"
              aria-selected={tab === i}
              className={`mode__tab ${tab === i ? "is-on" : ""}`}
              onClick={() => setTab(i)}
            >
              {tab === i && (
                <motion.span layoutId="mode-pill" className="mode__pill" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
              )}
              {x.label}
            </button>
          ))}
        </div>
        <div className="hero__pane">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <p>{t.text}</p>
              <div className="hero__ctas">
                <Btn href={t.cta.href}>{t.cta.label}</Btn>
                <a href={t.link.href} className="link-line">
                  {t.link.label} <Arrow size={16} />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      <motion.div
        className="hero__proof"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.05 }}
      >
        <div className="avatars">
          {["av-1", "av-2", "av-3", "av-4"].map((a) => (
            <img key={a} src={`/people/${a}.webp`} alt="" />
          ))}
        </div>
        <span className="stars" aria-label="Five stars">★★★★★</span>
        <b>Bestselling author of 8 books</b>
        <small>Featured in Femina, HT & Cosmopolitan</small>
      </motion.div>
    </header>
  );
}
