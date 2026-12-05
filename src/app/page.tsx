import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import { Arrow, Btn, Sparkle } from "@/components/Icons";
import { Accordion, FitFlips, ReviewsBlock } from "@/components/Interactive";
import { FloatSticker, Pop, Reveal, SmoothScroll } from "@/components/Motion";
import {
  BOOKS,
  CREDENTIALS,
  FAQS,
  MORE_BOOKS,
  NEW_BOOK,
  PRESS,
  SERVICES,
  SOCIALS,
  STATS,
  THERAPY_STEPS,
} from "@/data/content";

const RIBBON_A = ["Bestselling author", "Brand strategy", "1:1 therapy", "Ghostwriting", "Bluntly Yours podcast", "Author mentorship"];
const RIBBON_B = ["Stories that heal", "Clarity for brands", "Calm for people", "Words that work"];

function Ribbon({ words, tone }: { words: string[]; tone: "ink" | "lime" }) {
  const list = [...words, ...words, ...words, ...words];
  return (
    <div className={`ribbon ribbon--${tone}`} aria-hidden="true">
      <div className="ribbon__track">
        {list.map((w, i) => (
          <span key={i} className="ribbon__item">
            {w}
            <Sparkle size={24} color={tone === "ink" ? "#fffbf5" : "#17120f"} />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />

        <div className="ribbons">
          <Ribbon words={RIBBON_B} tone="lime" />
          <Ribbon words={RIBBON_A} tone="ink" />
        </div>

        {/* ---------- As featured in ---------- */}
        <section className="press" id="press" aria-label="As featured in">
          <div className="wrap press__row">
            <span className="press__label">As featured in</span>
            <div className="press__viewport">
              <div className="press__track">
                {[...PRESS, ...PRESS].map((p, i) => (
                  <img key={i} src={p.src} alt={i < PRESS.length ? p.alt : ""} className="press__logo" loading="lazy" />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Meet Shuchi ---------- */}
        <section className="sec" id="about">
          <div className="wrap meet__grid">
            <Reveal className="meet__photo" rotate={-3}>
              <div className="meet__back" />
              <div className="meet__frame">
                <img src="/people/shuchi.webp" alt="Shuchi Singh" loading="lazy" />
              </div>
              <div className="spin" aria-hidden="true">
                <svg className="ring" viewBox="0 0 150 150">
                  <defs>
                    <path id="circ2" d="M75,75 m-56,0 a56,56 0 1,1 112,0 a56,56 0 1,1 -112,0" />
                  </defs>
                  <text fontSize="12" fontWeight="800" letterSpacing="1.6" fill="#17120f">
                    <textPath href="#circ2">STORYTELLER ✦ AUTHOR ✦ COACH ✦</textPath>
                  </text>
                </svg>
                <span className="spin__core">✦</span>
              </div>
              <div className="arch__name">
                <b>Shuchi Singh</b>
                <span>Author, consultant & coach</span>
              </div>
            </Reveal>
            <div className="meet__copy">
              <Reveal>
                <span className="eyebrow">Meet Shuchi</span>
                <h2 className="h2">
                  Hi, I’m Shuchi. At the core,{" "}
                  <Pop delay={0.2}>
                    <span className="hl">a storyteller.</span>
                  </Pop>
                </h2>
                <p className="lede">
                  For as long as I can remember, I’ve been telling stories: sometimes for brands, sometimes for people, and
                  often to make sense of my own life. Whether it’s business or life, clarity always begins with the right
                  story.
                </p>
              </Reveal>
              <div className="creds">
                {CREDENTIALS.map((c, i) => (
                  <Reveal key={c.title} delay={i * 0.08} y={24}>
                    <div className="cred">
                      <span className={`cred__ico tone-${c.tone}`}>
                        <img src={c.icon} alt="" />
                      </span>
                      <div>
                        <b>{c.title}</b>
                        <span>{c.text}</span>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={0.2} className="meet__ctas">
                <Btn href="#contact">Schedule a call</Btn>
                <a href="https://shuchisingh.in/about-us/" target="_blank" rel="noopener noreferrer" className="link-line">
                  Read my full story <Arrow size={16} />
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------- New release ---------- */}
        <section className="release" id="new-release">
          <div className="wrap">
            <Reveal>
              <div className="release__card">
                <span className="release__badge">
                  <span className="pulse" /> New release · Out now on Amazon
                </span>
                <FloatSticker
                  src="/stickers/star.webp"
                  style={{ right: -30, top: -50, width: 120 }}
                  delay={0.2}
                />
                <FloatSticker
                  src="/stickers/heart.webp"
                  style={{ left: "44%", bottom: -36, width: 86 }}
                  delay={0.4}
                  amp={8}
                  className="sticker--hide-m"
                />
                <div className="release__visual">
                  <div className="release__orbit" />
                  <div className="release__disc" />
                  <img className="release__book" src={NEW_BOOK.cover} alt={`${NEW_BOOK.title} by Shuchi Singh`} />
                </div>
                <div className="release__copy">
                  <span className="eyebrow">{NEW_BOOK.hook}</span>
                  <h2 className="release__title">
                    Switch on your{" "}
                    <Pop>
                      <span className="hl hl--cream">energy saving</span>
                    </Pop>{" "}
                    mode.
                  </h2>
                  <p className="release__hook">{NEW_BOOK.lead}</p>
                  <p>{NEW_BOOK.body}</p>
                  <div className="stats3">
                    {NEW_BOOK.stats.map((s) => (
                      <div key={s.big} className={`stat tone-${s.tone}`}>
                        <b>{s.big}</b>
                        <span>{s.small}</span>
                      </div>
                    ))}
                  </div>
                  <div className="hero__ctas">
                    <Btn href={NEW_BOOK.href} variant="btn--ink" external>
                      Buy now on Amazon
                    </Btn>
                    <a href="#books" className="link-line">
                      See all books <Arrow size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- Sound familiar ---------- */}
        <section className="sec fit">
          <FitFlips
            head={
              <Reveal>
                <span className="eyebrow">Sound familiar?</span>
                <h2 className="h2">
                  Busy life.{" "}
                  <Pop delay={0.2}>
                    <span className="hl hl--pink">Quiet story.</span>
                  </Pop>
                </h2>
              </Reveal>
            }
          />
        </section>

        {/* ---------- Services ---------- */}
        <section className="sec" id="services">
          <div className="wrap">
            <div className="sec__head">
              <Reveal>
                <span className="eyebrow">Consulting, therapy & writing</span>
                <h2 className="h2">
                  Clarity always
                  <br /> starts with the{" "}
                  <Pop delay={0.2}>
                    <span className="hl">right story.</span>
                  </Pop>
                </h2>
              </Reveal>
              <Reveal delay={0.15} className="sec__aside">
                <p className="lede">
                  20 years in marketing and content strategy, an MSc in Psychology and eight books later, I help brands find
                  their voice and people find their way back to themselves.
                </p>
                <Btn href="#contact" variant="btn--cream">
                  Request a portfolio
                </Btn>
              </Reveal>
            </div>
            <div className="svcs">
              {SERVICES.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.1} y={70}>
                  <a href={s.tone === "violet" ? "#therapy" : "#contact"} className={`svc tone-${s.tone}`}>
                    <div className="svc__top">
                      <span>{s.num}</span>
                      <span>{s.meta}</span>
                    </div>
                    <div className="svc__icon">
                      <img src={s.icon} alt="" />
                    </div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    <div className="svc__foot">
                      <div className="tags">
                        {s.tags.map((t) => (
                          <span key={t} className="tag">
                            {t}
                          </span>
                        ))}
                      </div>
                      <span className="svc__go">
                        <Arrow />
                      </span>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
            <div className="svcs__more">
              <a href="#faq" className="link-line">
                Not sure where to start? Read the quick FAQ <Arrow size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* ---------- Books (dark panel) ---------- */}
        <section className="panel" id="books">
          <div className="wrap">
            <div className="sec__head">
              <Reveal>
                <span className="eyebrow">The bookshelf</span>
                <h2 className="h2">
                  Stories that say the{" "}
                  <Pop delay={0.2}>
                    <span className="hl hl--flip">hard things.</span>
                  </Pop>
                </h2>
              </Reveal>
              <Reveal delay={0.15} className="sec__aside">
                <p className="lede">
                  Romantic comedies, body-positive fiction, women’s erotica and poetry on the raw edges of mental health.
                  Readers say my books give words to feelings they’ve struggled to name.
                </p>
              </Reveal>
            </div>

            <div className="cases">
              {BOOKS.map((b, i) => (
                <article key={b.slug} className="case">
                  <div className={`case__media tone-${b.tone}`}>
                    <span className="case__chip">{b.genre}</span>
                    <img src={b.cover} alt={`${b.title} book cover`} loading="lazy" />
                  </div>
                  <div className="case__body">
                    <div className="case__meta">
                      <span>Shuchi Singh</span>
                      <span>
                        Book {String(i + 2).padStart(2, "0")} / 08
                      </span>
                    </div>
                    <h3>{b.title}</h3>
                    <p>
                      <strong>{b.tagline}</strong> {b.blurb}
                    </p>
                    {b.review && (
                      <div className={`case__quote tone-${b.tone}`}>
                        ★★★★★ “{b.review.text}”<b>{b.review.by}, reader review</b>
                      </div>
                    )}
                    <div className="case__foot" style={{ marginTop: b.review ? "auto" : 28 }}>
                      <Btn href={b.href} variant="btn--ink" external>
                        Buy on Amazon
                      </Btn>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="shelf">
              <Reveal>
                <span className="eyebrow">More from the shelf</span>
                <h3 className="h2" style={{ fontSize: "clamp(36px,4vw,56px)", marginTop: 18 }}>
                  Poems, shorts & love across borders.
                </h3>
              </Reveal>
              <div className="shelf__list">
                {MORE_BOOKS.map((b, i) => (
                  <Reveal key={b.title} delay={i * 0.1}>
                    <a href={b.href} target="_blank" rel="noopener noreferrer" className="mini">
                      <div className="mini__img">
                        <img src={b.cover} alt={`${b.title} book cover`} loading="lazy" />
                      </div>
                      <h4>{b.title}</h4>
                      <small>
                        {b.genre} <Arrow size={16} />
                      </small>
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="stats4">
              {STATS.map((s, i) => (
                <Reveal key={s.value} delay={i * 0.08}>
                  <b className={`c-${s.tone === "pink-pastel" ? "pastel" : s.tone === "pink" ? "hot" : s.tone}`}>{s.value}</b>
                  <span>{s.label}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Therapy ---------- */}
        <section className="sec coach" id="therapy">
          <div className="wrap coach__grid">
            <Reveal className="arch">
              <div style={{ position: "relative" }}>
                <div className="arch__frame">
                  <img src="/people/shuchi.webp" alt="Shuchi Singh, therapist and coach" loading="lazy" />
                </div>
                <div className="spin" aria-hidden="true">
                  <svg className="ring" viewBox="0 0 150 150">
                    <defs>
                      <path id="circ" d="M75,75 m-56,0 a56,56 0 1,1 112,0 a56,56 0 1,1 -112,0" />
                    </defs>
                    <text fontSize="12" fontWeight="800" letterSpacing="1.6" fill="#17120f">
                      <textPath href="#circ">SAFE ✦ CONFIDENTIAL ✦ KIND ✦ HONEST ✦</textPath>
                    </text>
                  </svg>
                  <span className="spin__core">
                    <Arrow size={22} />
                  </span>
                </div>
                <div className="arch__name">
                  <b>Shuchi Singh</b>
                  <span>MSc Psychology, therapist & coach</span>
                </div>
              </div>
            </Reveal>

            <div className="coach__copy">
              <Reveal>
                <span className="eyebrow">Therapy & counselling, done with you</span>
                <h2 className="h2">
                  Feeling stuck?
                  <br /> It’s your story.{" "}
                  <Pop delay={0.2}>
                    <span className="hl hl--blue">Let’s read it together.</span>
                  </Pop>
                </h2>
                <p className="lede">
                  If you’ve landed here, you’ve already taken a step most people avoid for far too long. I bring the science
                  from my MSc in Psychology, and more than that, lived experience. Some days I’ll listen, other days I’ll push.
                  Real change needs both.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <Accordion items={THERAPY_STEPS} />
              </Reveal>
              <div className="plans">
                <Reveal delay={0.05}>
                  <div className="plan tone-cream" style={{ height: "100%" }}>
                    <h4>Group workshops</h4>
                    <small>For organisations, schools & communities</small>
                    <div className="plan__big">
                      Teams <small>workshops</small>
                    </div>
                    <ul>
                      <li>Burnout & workplace stress</li>
                      <li>Storytelling & clarity sessions</li>
                      <li>Mental health awareness talks</li>
                    </ul>
                    <Btn href="#contact" variant="btn--cream">
                      Plan a workshop
                    </Btn>
                  </div>
                </Reveal>
                <Reveal delay={0.15}>
                  <div className="plan plan--hot tone-hot" style={{ height: "100%" }}>
                    <span className="plan__flag">Most booked</span>
                    <h4>1:1 therapy</h4>
                    <small>Just you, me and your goals</small>
                    <div className="plan__big">
                      1:1 <small>online sessions</small>
                    </div>
                    <ul>
                      <li>Evidence-based, practical sessions</li>
                      <li>Clear goals, set together</li>
                      <li>Safe, confidential & judgement-free</li>
                    </ul>
                    <Btn href="#contact" variant="btn--ink">
                      Book a session
                    </Btn>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Reviews ---------- */}
        <section className="sec reviews">
          <ReviewsBlock
            intro={
              <>
                <span className="eyebrow">Kind words</span>
                <h2 className="h2" style={{ marginTop: 22 }}>
                  Readers who{" "}
                  <Pop delay={0.2}>
                    <span className="hl">felt seen.</span>
                  </Pop>
                </h2>
                <div className="score">
                  <b>8</b>
                  <div>
                    <span className="stars">★★★★★</span>
                    <small>books, one voice: blunt, funny and kind</small>
                  </div>
                </div>
                <p className="lede" style={{ maxWidth: 380 }}>
                  “Every story has the power to heal, connect, or create. The magic lies in how it’s told.”
                </p>
              </>
            }
          />
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="sec" id="faq">
          <div className="wrap faq__grid">
            <Reveal className="faq__side">
              <span className="eyebrow">FAQ</span>
              <h2 className="h2" style={{ marginTop: 22 }}>
                Questions?
                <br />
                <Pop delay={0.2}>
                  <span className="hl hl--pink">Good.</span>
                </Pop>
              </h2>
              <div className="unsure">
                <div className="unsure__top">
                  <img src="/people/shuchi.webp" alt="" />
                  <div>
                    <b>Still unsure?</b>
                    <span>Shuchi usually replies within a day</span>
                  </div>
                </div>
                <p>
                  Consulting project, therapy session, brand collaboration, podcast invite, or just to say hello. I’m always
                  happy to connect.
                </p>
                <Btn href="#contact" variant="btn--ink">
                  Say hello
                </Btn>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <Accordion items={FAQS.map((f) => ({ title: f.q, text: f.a }))} className="faq" />
            </Reveal>
          </div>
        </section>
      </main>

      {/* ---------- CTA + Footer ---------- */}
      <footer className="cta" id="contact">
        <div className="wrap">
          <div className="cta__card">
            <FloatSticker src="/stickers/megaphone-cream.webp" style={{ right: "6%", top: 40, width: "min(22vw, 260px)" }} delay={0.2} className="sticker--hide-m" />
            <FloatSticker src="/stickers/star.webp" style={{ right: "34%", top: 30, width: 96 }} delay={0.35} amp={8} />
            <FloatSticker src="/stickers/heart.webp" style={{ right: "2%", top: 230, width: 77 }} delay={0.5} amp={7} className="sticker--hide-m" />
            <span className="cta__status">
              <span className="pulse" /> Open for consulting & therapy sessions
            </span>
            <Reveal>
              <h2 className="cta__title">
                Let’s find
                <br /> your <em>story.</em>
              </h2>
            </Reveal>
            <div className="cta__row">
              <p>
                Whether you need clarity for your brand, your writing, or your own life, you’re in the right place. Tell me
                where you are and where you want to be.
              </p>
              <div className="cta__btns">
                <Btn href="https://shuchisingh.in/contact/" variant="btn--ink" external>
                  Schedule a call
                </Btn>
                <Btn href={NEW_BOOK.href} variant="btn--cream" external>
                  Get the new book
                </Btn>
              </div>
            </div>

            <div className="foot">
              <div>
                <h5>Consulting</h5>
                <ul>
                  <li><a href="#services">Content strategy</a></li>
                  <li><a href="#services">Creative leadership</a></li>
                  <li><a href="#services">Ghostwriting</a></li>
                  <li><a href="#services">Author mentorship</a></li>
                </ul>
              </div>
              <div>
                <h5>Therapy</h5>
                <ul>
                  <li><a href="#therapy">Individual therapy</a></li>
                  <li><a href="#therapy">Burnout & stress</a></li>
                  <li><a href="#therapy">Relationships</a></li>
                  <li><a href="#therapy">Group workshops</a></li>
                </ul>
              </div>
              <div>
                <h5>Books</h5>
                <ul>
                  <li><a href="#new-release">Switch On Your Energy Saving Mode</a></li>
                  <li><a href="#books">I Am Big. So What?!</a></li>
                  <li><a href="#books">A Cage of Desires</a></li>
                  <li><a href="#books">Done With Men</a></li>
                </ul>
              </div>
              <div>
                <h5>Say hello</h5>
                <div className="socials">
                  {SOCIALS.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                      {s.short}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="wordmark" aria-hidden="true">
              {"shuchi".split("").map((c, i) => (
                <span key={i}>{c}</span>
              ))}
              <span className="wm-dot">.</span>
            </div>
          </div>
          <div className="copy">
            <span>© 2026 Shuchi Singh. All rights reserved.</span>
            <span>Author · Brand Consultant · Mental Health Coach</span>
          </div>
        </div>
      </footer>
    </>
  );
}
