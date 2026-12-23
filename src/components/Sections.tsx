import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  CLIENTS, EMAIL, FAQ, FEATURED_CASE, FOOTER_COLS, NAV, PROJECTS, SERVICES, STEPS, type Project,
} from '../data'
import { HeroMark } from './HeroMark'
import { Mark, Wordmark } from './Logo'

const Arrow = () => <span className="arrow" aria-hidden="true">→</span>

/** Four-point star: the Pole Star. */
export const Star = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
    <path d="M8 0 9.3 6.7 16 8 9.3 9.3 8 16 6.7 9.3 0 8 6.7 6.7Z" fill="currentColor" />
  </svg>
)

/** Local time in Bengaluru, updated each minute. */
function useBengaluruTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const t = setInterval(() => setTime(fmt()), 15_000)
    return () => clearInterval(t)
  }, [])
  return time
}

/* ---------- Navigation ---------- */
export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const time = useBengaluruTime()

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
          <span className="nav__time">BLR {time}</span>
          <a className="btn btn--light btn--sm" href="#contact">Start a project <Star className="btn__star" /></a>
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
        {[...NAV, { href: '#contact', label: 'Contact' }].map((n) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>
        ))}
      </nav>
    </header>
  )
}

/* ---------- The pillar: a hairline down the page, filling as you scroll ---------- */
export function Pillar() {
  const fill = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        const p = max > 0 ? Math.min(1, window.scrollY / max) : 0
        fill.current?.style.setProperty('transform', `scaleY(${p.toFixed(4)})`)
      })
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [])
  return (
    <div className="pillar" aria-hidden="true">
      <Star className="pillar__star" />
      <span className="pillar__fill" ref={fill} />
    </div>
  )
}

/* ---------- Section frame: number on the pillar, title, optional aside ---------- */
function Section({ id, num, title, aside, children, className = '' }: {
  id: string; num: string; title: string; aside?: ReactNode; children: ReactNode; className?: string
}) {
  return (
    <section className={`sec ${className}`} id={id}>
      <header className="sec__head reveal">
        <span className="sec__num">{num}</span>
        <h2>{title}</h2>
        {aside}
      </header>
      {children}
    </section>
  )
}

/* ---------- Hero ---------- */
export function Hero() {
  const time = useBengaluruTime()
  return (
    <section className="hero">
      <div className="hero__meta">
        <span>12.97° N, 77.59° E</span>
        <span>Bengaluru · {time} IST</span>
        <span className="status"><i /> Taking on projects for 2027</span>
      </div>

      <div className="hero__grid">
        <h1 className="hero__title">
          A steady direction, and the strength to build&nbsp;on&nbsp;it.
        </h1>
        <HeroMark />
      </div>

      <div className="hero__foot">
        <p className="hero__intro">Software, branding and digital marketing.</p>
        <div className="hero__ctas">
          <a className="btn btn--light" href="#contact">Start a project <Star className="btn__star" /></a>
          <a className="link" href="#work">See our work <Arrow /></a>
        </div>
      </div>

      <p className="clients reveal">
        <span className="clients__label">Trusted by</span>{' '}
        {CLIENTS.map((c, i) => (
          <span key={c}>
            <b>{c}</b>{i < CLIENTS.length - 2 ? ', ' : i === CLIENTS.length - 2 ? ' and ' : '.'}
          </span>
        ))}
        <span className="clients__note">Placeholder names.</span>
      </p>
    </section>
  )
}

/* ---------- Work: numbered list with a preview that follows the cursor ---------- */
const BARS = [32, 48, 41, 63, 58, 77, 86]

function Media({ kind }: { kind: Project['media'] }) {
  switch (kind) {
    case 'app':
      return (
        <div className="media media--grid">
          <div className="mock mock--app">
            <div className="mock__bar"><i /><i /><i /></div>
            <div className="mock__rows"><b /><b /><b /><b className="short" /></div>
          </div>
        </div>
      )
    case 'brand':
      return <div className="media media--stone"><div className="mock mock--brand"><span>Aa</span><i /><i /><i /></div></div>
    case 'chart':
      return (
        <div className="media media--lines">
          <div className="mock mock--chart">{BARS.map((h, i) => <i key={i} style={{ ['--h' as string]: `${h}%` }} />)}</div>
        </div>
      )
    case 'site':
      return (
        <div className="media media--dark">
          <div className="mock mock--site"><div className="mock__hero" /><div className="mock__cols"><i /><i /><i /></div></div>
        </div>
      )
  }
}

export function Work() {
  const [active, setActive] = useState<number | null>(null)
  const preview = useRef<HTMLDivElement>(null)
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: 0 })

  useEffect(() => () => cancelAnimationFrame(pos.current.raf), [])

  const follow = (e: React.MouseEvent) => {
    const p = pos.current
    p.tx = e.clientX
    p.ty = e.clientY
    if (p.raf) return
    const step = () => {
      p.x += (p.tx - p.x) * 0.18
      p.y += (p.ty - p.y) * 0.18
      preview.current?.style.setProperty('transform', `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`)
      p.raf = Math.abs(p.tx - p.x) + Math.abs(p.ty - p.y) > 0.5 ? requestAnimationFrame(step) : 0
    }
    p.raf = requestAnimationFrame(step)
  }

  const enter = (i: number, e: React.MouseEvent) => {
    if (active === null) { pos.current.x = e.clientX; pos.current.y = e.clientY }
    setActive(i)
  }

  return (
    <Section id="work" num="01" title="Selected work">
      <ul className={`work${active !== null ? ' is-hovering' : ''}`} onMouseMove={follow} onMouseLeave={() => setActive(null)}>
        {PROJECTS.map((p, i) => (
          <li key={p.title} className={`work__row reveal${active === i ? ' is-active' : ''}`} onMouseEnter={(e) => enter(i, e)}>
            <a href="#work">
              <span className="work__idx">{String(i + 1).padStart(2, '0')}</span>
              <span className="work__title">{p.title}</span>
              <span className="work__tags">{p.tags.slice(0, -1).join(' · ')}</span>
              <span className={`tag tag--${p.status.replace(' ', '-').toLowerCase()}`}>{p.status}</span>
              <span className="work__year">{p.tags[p.tags.length - 1]}</span>
              <Arrow />
            </a>
            <div className="work__media-inline" aria-hidden="true"><Media kind={p.media} /></div>
          </li>
        ))}
      </ul>

      <div className={`work__preview${active !== null ? ' is-on' : ''}`} ref={preview} aria-hidden="true">
        <div className="work__preview-inner">
          {PROJECTS.map((p, i) => (
            <div key={p.title} className={`work__slide${active === i ? ' is-on' : ''}`}><Media kind={p.media} /></div>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ---------- Services + handover ---------- */
export function Services() {
  return (
    <Section
      id="services"
      num="02"
      title="Three disciplines, one team"
    >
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

    </Section>
  )
}

/* ---------- Case studies ---------- */
export function Cases() {
  const f = FEATURED_CASE
  return (
    <Section id="cases" num="03" title="Case study">
      <article className="feature reveal">
        <p className="feature__client">{f.client} <span>/</span> {f.area}</p>
        <h3>{f.title}</h3>
        <div className="feature__grid">
          <div>
            <p>{f.body}</p>
            <a className="link" href="#cases">Read the case study <Arrow /></a>
          </div>
          <dl className="stats">
            {f.stats.map((s) => <div key={s.label}><dd>{s.value}</dd><dt>{s.label}</dt></div>)}
          </dl>
        </div>
        <p className="note">Placeholder figures.</p>
      </article>

    </Section>
  )
}

/* ---------- Process, FAQ, quote ---------- */
export function Process() {
  return (
    <Section id="process" num="04" title="Ask first, then build">
      <ol className="steps">
        {STEPS.map((s, i) => (
          <li key={s.title} className={`reveal${'ongoing' in s && s.ongoing ? ' is-ongoing' : ''}`}>
            <span className="steps__num">{String(i + 1).padStart(2, '0')}{'ongoing' in s && s.ongoing && <em><i /> Ongoing</em>}</span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Faq() {
  return (
    <Section id="faq" num="05" title="Questions">
      <div className="faq">
        {FAQ.map((f) => (
          <details key={f.q} className="reveal">
            <summary>{f.q}<span className="faq__icon" aria-hidden="true" /></summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>

    </Section>
  )
}

/* ---------- Contact + footer ---------- */
const SERVICE_OPTIONS = ['Software', 'Branding', 'Marketing']

/**
 * Contact form, handled by Netlify Forms. Netlify finds the form through the
 * hidden static copy in index.html (same name and fields); this one posts to it.
 */
export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      const data = new FormData(form)
      // Several checkboxes share one name; send them as one readable line
      const services = data.getAll('services').join(', ')
      data.delete('services')
      data.set('services', services)
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <Section id="contact" num="06" title="Start a project" className="contact">
      <div className="contact__grid">
        <div className="contact__side reveal">
          <p>Tell us what you need. We reply within two working days.</p>
          <a className="link" href={`mailto:${EMAIL}`}>{EMAIL} <Arrow /></a>
        </div>

        {status === 'sent' ? (
          <div className="form form--done reveal is-in" role="status">
            <Star className="form__star" />
            <h3>Thank you.</h3>
            <p>We will be in touch within two working days.</p>
            <button type="button" className="link" onClick={() => setStatus('idle')}>Send another <Arrow /></button>
          </div>
        ) : (
          <form className="form reveal" name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submit}>
            <input type="hidden" name="form-name" value="contact" />
            <p className="form__trap"><label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>

            <div className="form__row">
              <label className="field">
                <span>Name</span>
                <input id="contact-name" name="name" type="text" autoComplete="name" required />
              </label>
              <label className="field">
                <span>Email</span>
                <input id="contact-email" name="email" type="email" autoComplete="email" required />
              </label>
            </div>

            <label className="field">
              <span>Company <em>optional</em></span>
              <input id="contact-company" name="company" type="text" autoComplete="organization" />
            </label>

            <fieldset className="field chips">
              <legend>What do you need?</legend>
              <div>
                {SERVICE_OPTIONS.map((o) => (
                  <label key={o} className="chip">
                    <input id={`contact-service-${o.toLowerCase()}`} type="checkbox" name="services" value={o} />
                    <span>{o}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="field">
              <span>Message</span>
              <textarea id="contact-message" name="message" rows={4} required placeholder="What should we know?" />
            </label>

            <div className="form__foot">
              <button className="btn btn--light" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send'} <Star className="btn__star" />
              </button>
              {status === 'error' && (
                <p className="form__error" role="alert">That did not send. Please try again, or email {EMAIL}.</p>
              )}
            </div>
          </form>
        )}
      </div>
    </Section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__pattern" aria-hidden="true" />
      <div className="footer__inner">
        <div className="footer__brand">
          <p className="footer__built"><Star className="footer__star" /> Built in Bengaluru, India.</p>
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
      <Wordmark className="footer__word" />
      <div className="footer__base">
        <span>© 2026 The North Pillar</span>
        <span>@thenorthpillar · thenorthpillar.com</span>
      </div>
    </footer>
  )
}
