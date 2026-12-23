import { useEffect, useState } from 'react'
import { CASES, CLIENTS, EMAIL, FEATURED_CASE, FOOTER_COLS, HERO_LINES, NAV, PROJECTS, SERVICES, STEPS, type Project } from '../data'
import { HeroMark } from './HeroMark'
import { Lockup, Mark, Wordmark } from './Logo'

const Arrow = () => <span aria-hidden="true">→</span>

/* ---------- Navigation ---------- */
export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}`} id="top">
      <div className="nav__inner">
        <a className="nav__brand" href="#top" aria-label="The North Pillar, home">
          <Mark className="nav__mark" />
          <Wordmark className="nav__word" />
        </a>
        <nav className="nav__links" aria-label="Primary">
          {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
        </nav>
        <div className="nav__actions">
          <a className="btn btn--ghost btn--sm" href="#contact">Book a call</a>
          <a className="btn btn--light btn--sm" href="#contact">Start a project</a>
          <button
            className="nav__toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            <span /><span />
          </button>
        </div>
      </div>
      <nav className={`mobile-menu${open ? ' is-open' : ''}`} id="mobile-menu" aria-label="Mobile">
        {NAV.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>)}
      </nav>
    </header>
  )
}

/* ---------- Hero ---------- */
export function Hero() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setActive((i) => (i + 1) % HERO_LINES.length), 2800)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="hero">
      <a className="pill" href="#cases">
        <span className="pill__tag">New</span>
        <span className="pill__text">Case study: a faster checkout for a Bengaluru food brand</span>
        <span className="pill__cta">
          Read it
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
        </span>
      </a>

      <div className="hero__grid">
        <div className="hero__copy">
          <h1>A steady direction, and the strength to build on it.</h1>
          <div className="hero__ctas">
            <a className="btn btn--light" href="#contact">Start a project</a>
            <a className="btn btn--ghost" href="#work">See our work</a>
          </div>
        </div>

        <HeroMark />

        <ul className="hero__list" aria-label="What we do">
          {HERO_LINES.map((l, i) => <li key={l} className={i === active ? 'is-active' : undefined}>{l}</li>)}
        </ul>
      </div>

      <div className="clients" aria-label="Clients (placeholder names)">
        {CLIENTS.map((c) => <span key={c.name} className={`client client--${c.style}`}>{c.name}</span>)}
      </div>
    </section>
  )
}

/* ---------- Section heading ---------- */
function Head({ eyebrow, title, link, lede }: { eyebrow: string; title: string; link?: [string, string]; lede?: string }) {
  return (
    <div className="section__head reveal">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {link && <a className="link-arrow" href={link[1]}>{link[0]} <Arrow /></a>}
      {lede && <p className="section__lede">{lede}</p>}
    </div>
  )
}

/* ---------- Work ---------- */
const BARS = [32, 48, 41, 63, 58, 77, 86]

function Media({ kind }: { kind: Project['media'] }) {
  switch (kind) {
    case 'app':
      return (
        <div className="project__media media media--grid">
          <div className="mock mock--app">
            <div className="mock__bar"><i /><i /><i /></div>
            <div className="mock__rows"><b /><b /><b /><b className="short" /></div>
          </div>
        </div>
      )
    case 'brand':
      return (
        <div className="project__media media media--stone">
          <div className="mock mock--brand"><span>Aa</span><i /><i /><i /></div>
        </div>
      )
    case 'chart':
      return (
        <div className="project__media media media--lines">
          <div className="mock mock--chart">
            {BARS.map((h, i) => <i key={i} style={{ ['--h' as string]: `${h}%` }} />)}
          </div>
        </div>
      )
    case 'site':
      return (
        <div className="project__media media media--dark">
          <div className="mock mock--site"><div className="mock__hero" /><div className="mock__cols"><i /><i /><i /></div></div>
        </div>
      )
  }
}

export function Work() {
  return (
    <section className="section" id="work">
      <Head eyebrow="Selected work" title="What we have built recently" link={['All projects', '#work']} />
      <div className="projects">
        {PROJECTS.map((p) => (
          <article key={p.title} className={`project${p.large ? ' project--lg' : ''} reveal`}>
            <Media kind={p.media} />
            <div className="project__meta">
              <div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
              <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ---------- Services ---------- */
export function Services() {
  return (
    <section className="section" id="services">
      <Head
        eyebrow="Services"
        title="Three disciplines, one team"
        lede="Most problems cross a line between code, brand and marketing. We keep all three in the same room so nothing is lost in the handover."
      />
      <div className="services">
        {SERVICES.map((s, i) => (
          <article key={s.title} className="service reveal">
            <span className="service__num">{String(i + 1).padStart(2, '0')}</span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ---------- Case studies ---------- */
export function Cases() {
  const f = FEATURED_CASE
  return (
    <section className="section" id="cases">
      <Head eyebrow="Case studies" title="The question, the choice, the result" link={['All case studies', '#cases']} />

      <article className="case case--feature reveal">
        <div className="case__body">
          <p className="case__client">{f.client} <span>·</span> {f.area}</p>
          <h3>{f.title}</h3>
          <p>{f.body}</p>
          <a className="link-arrow" href="#cases">Read the case study <Arrow /></a>
        </div>
        <dl className="case__stats">
          {f.stats.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}
          <p className="case__note">Placeholder figures. Replace with measured results, the period and who was measured.</p>
        </dl>
      </article>

      <div className="cases">
        {CASES.map((c) => (
          <article key={c.title} className="case reveal">
            <p className="case__client">{c.client} <span>·</span> {c.area}</p>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
            <a className="link-arrow" href="#cases">Read more <Arrow /></a>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ---------- Process + quote ---------- */
export function Process() {
  return (
    <>
      <section className="section" id="process">
        <Head eyebrow="How we work" title="Ask first, then build" />
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li key={s.title} className="reveal">
              <span>{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section quote reveal">
        <blockquote>
          <p>“They asked better questions about our customers than we did. The new checkout came out of the first week of conversations.”</p>
          <footer><strong>Client name</strong><span>Founder, Kaveri Foods (placeholder)</span></footer>
        </blockquote>
      </section>
    </>
  )
}

/* ---------- CTA + footer ---------- */
export function Cta() {
  return (
    <section className="cta" id="contact">
      <div className="cta__inner reveal">
        <div className="cta__copy">
          <h2>What should you do next?</h2>
          <p>Tell us what is slowing your business down. We will reply within two working days with one practical next step.</p>
          <div className="hero__ctas">
            <a className="btn btn--light" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a className="btn btn--ghost" href="#contact">Book a 30-minute call</a>
          </div>
        </div>
        <div className="cta__pattern" aria-hidden="true" />
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <Lockup className="footer__lockup" />
          <p>Software development, branding and digital marketing from Bengaluru.</p>
        </div>
        <div className="footer__cols">
          {FOOTER_COLS.map((c) => (
            <div key={c.title}>
              <h4>{c.title}</h4>
              {c.links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
            </div>
          ))}
        </div>
      </div>
      <div className="footer__base">
        <span>© 2026 The North Pillar. Bengaluru, India.</span>
        <span>@thenorthpillar · thenorthpillar.com</span>
      </div>
    </footer>
  )
}
