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
  SPEAKING_TOPICS,
} from "@/data/content";

const RIBBON_A = ["Brand strategy", "Author mentorship", "Public speaking"];
const RIBBON_B = ["Books", "Human behaviour", "Creative leadership", "Storytelling"];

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
              <div className="meet__frame meet__frame--photo">
                <img src="/people/shuchi-colour.webp" alt="Shuchi Singh, author, brand strategist and speaker" loading="lazy" />
              </div>
              <div className="spin" aria-hidden="true">
                <svg className="ring" viewBox="0 0 150 150">
                  <defs>
                    <path id="circ2" d="M75,75 m-56,0 a56,56 0 1,1 112,0 a56,56 0 1,1 -112,0" />
                  </defs>
                  <text fontSize="12" fontWeight="800" letterSpacing="1.6" fill="#17120f">
                    <textPath href="#circ2">STORYTELLER ✦ AUTHOR ✦ SPEAKER ✦</textPath>
                  </text>
                </svg>
                <span className="spin__core">✦</span>
              </div>
              <div className="arch__name">
                <b>Shuchi Singh</b>
                <span>Author, brand strategist & speaker</span>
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
                  I’ve spent the last two decades telling stories, through books, brands, campaigns and conversations. Along
                  the way, I’ve led marketing and creative teams, built content ecosystems for some of India’s leading
                  brands, published across genres and studied the psychology behind what makes people think, feel and act.
                </p>
                <p className="lede" style={{ marginTop: 14 }}>
                  Today, I bring these worlds together through brand consulting, author mentorship, writing and speaking.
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
                <Btn href="#contact">Work with me</Btn>
                <a href="#speaking" className="link-line">
                  Invite me to speak <Arrow size={16} />
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------- Sound familiar ---------- */}
        <section className="sec fit">
          <FitFlips
            head={
              <Reveal>
                <span className="eyebrow">Sound familiar?</span>
                <h2 className="h2">
                  Busy brand. Big idea.{" "}
                  <Pop delay={0.2}>
                    <span className="hl hl--pink">Stuck story.</span>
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
                <span className="eyebrow">Work with me</span>
                <h2 className="h2">
                  Good stories. Clear strategy.{" "}
                  <Pop delay={0.2}>
                    <span className="hl">Real impact.</span>
                  </Pop>
                </h2>
              </Reveal>
              <Reveal delay={0.15} className="sec__aside">
                <p className="lede">
                  I work with businesses, leaders, aspiring authors and organisations that want to do something meaningful
                  with their ideas.
                </p>
                <Btn href="#contact" variant="btn--cream">
                  Let’s talk
                </Btn>
              </Reveal>
            </div>
            <div className="svcs">
              {SERVICES.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.1} y={70}>
                  <a href={s.href} id={s.id} className={`svc tone-${s.tone}`}>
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

        {/* ---------- Speaking & Workshops ---------- */}
        <section className="sec coach" id="speaking">
          <div className="wrap coach__grid">
            <Reveal className="arch">
              <div style={{ position: "relative" }}>
                <div className="arch__frame arch__frame--photo">
                  <img src="/people/shuchi-speaker.webp" alt="Shuchi Singh, speaker and brand strategist" loading="lazy" />
                </div>
                <div className="spin" aria-hidden="true">
                  <svg className="ring" viewBox="0 0 150 150">
                    <defs>
                      <path id="circ" d="M75,75 m-56,0 a56,56 0 1,1 112,0 a56,56 0 1,1 -112,0" />
                    </defs>
                    <text fontSize="12" fontWeight="800" letterSpacing="1.6" fill="#17120f">
                      <textPath href="#circ">KEYNOTES ✦ PANELS ✦ WORKSHOPS ✦</textPath>
                    </text>
                  </svg>
                  <span className="spin__core">
                    <Arrow size={22} />
                  </span>
                </div>
                <div className="arch__name">
                  <b>Shuchi Singh</b>
                  <span>Speaker, author & strategist</span>
                </div>
              </div>
            </Reveal>

            <div className="coach__copy">
              <Reveal>
                <span className="eyebrow">Speaking & Workshops</span>
                <h2 className="h2">
                  Conversations{" "}
                  <Pop delay={0.2}>
                    <span className="hl hl--blue">worth having.</span>
                  </Pop>
                </h2>
                <p className="lede">
                  I speak about the things I have spent much of my professional and personal life exploring: brands,
                  creativity, writing, human behaviour and the complicated business of being human.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <span className="eyebrow" style={{ marginBottom: 16 }}>Topics I speak on</span>
                <Accordion items={SPEAKING_TOPICS} />
              </Reveal>
              <div className="plans">
                <Reveal delay={0.05}>
                  <div className="plan tone-cream" style={{ height: "100%" }}>
                    <h4>Workshops & Masterclasses</h4>
                    <small>Interactive sessions for teams</small>
                    <div className="plan__big">
                      Teams <small>workshops</small>
                    </div>
                    <ul>
                      <li>Leadership teams</li>
                      <li>Marketing professionals</li>
                      <li>Aspiring writers</li>
                    </ul>
                    <Btn href="#contact" variant="btn--cream">
                      Plan a workshop
                    </Btn>
                  </div>
                </Reveal>
                <Reveal delay={0.15}>
                  <div className="plan plan--hot tone-hot" style={{ height: "100%" }}>
                    <h4>Keynotes & Conversations</h4>
                    <small>On stage, on panels, on air</small>
                    <div className="plan__big">
                      Keynotes <small>& panels</small>
                    </div>
                    <ul>
                      <li>Corporate events & conferences</li>
                      <li>Literary festivals</li>
                      <li>Panels & podcasts</li>
                    </ul>
                    <Btn href="#contact" variant="btn--ink">
                      Invite me to speak
                    </Btn>
                  </div>
                </Reveal>
              </div>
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
                    <a href="#speaking" className="link-line">
                      Bring this conversation to your workplace <Arrow size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- Books (dark panel) ---------- */}
        <section className="panel" id="books">
          <div className="wrap">
            <div className="sec__head">
              <Reveal>
                <span className="eyebrow">The bookshelf</span>
                <h2 className="h2">
                  A life between{" "}
                  <Pop delay={0.2}>
                    <span className="hl hl--flip">the pages.</span>
                  </Pop>
                </h2>
              </Reveal>
              <Reveal delay={0.15} className="sec__aside">
                <p className="lede">
                  Romantic comedies, body-positive fiction, women’s fiction, short stories, poetry and non-fiction. Eight
                  books across genres, each one a different way of being human.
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

        {/* ---------- Reviews ---------- */}
        <section className="sec reviews">
          <ReviewsBlock
            intro={
              <>
                <span className="eyebrow">Kind words</span>
                <h2 className="h2" style={{ marginTop: 22 }}>
                  Words from{" "}
                  <Pop delay={0.2}>
                    <span className="hl">readers.</span>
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
                  “Every story has the power to connect, move or create. The magic lies in how it’s told.”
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
                  <img src="/people/shuchi-face.webp" alt="" />
                  <div>
                    <b>Still unsure?</b>
                    <span>Shuchi usually replies within a day</span>
                  </div>
                </div>
                <p>
                  A brand project, a book you want to write, a speaking invite, or just to say hello. I’m always happy to
                  connect.
                </p>
                <Btn href="#contact" variant="btn--ink">
                  Let’s talk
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
              <span className="pulse" /> Open for consulting, mentorship & speaking
            </span>
            <Reveal>
              <h2 className="cta__title">
                Let’s make something
                <br /> worth <em>talking about.</em>
              </h2>
            </Reveal>
            <div className="cta__row">
              <p>
                A brand that needs direction, a book you’ve been meaning to write, or a conversation you’d like to bring to
                your audience? I’d love to hear what you have in mind.
              </p>
              <div className="cta__btns">
                <Btn href="mailto:shuchi.singh@gmail.com" variant="btn--ink" external>
                  Let’s work together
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
                  <li><a href="#services">Brand consultancy</a></li>
                  <li><a href="#services">Content & creative strategy</a></li>
                  <li><a href="#mentorship">1:1 Author mentorship</a></li>
                </ul>
              </div>
              <div>
                <h5>Speaking & Workshops</h5>
                <ul>
                  <li><a href="#speaking">Keynotes & conversations</a></li>
                  <li><a href="#speaking">Workshops & masterclasses</a></li>
                  <li><a href="#speaking">Speaking topics</a></li>
                  <li><a href="#new-release">Energy Saving Mode sessions</a></li>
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
            <span>Author · Brand Strategist · Speaker</span>
          </div>
        </div>
      </footer>
    </>
  );
}
