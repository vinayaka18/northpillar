import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  CLIENTS, EMAIL, FACTS, FOOTER_COLS, NAV, PROJECTS, QUOTES, SERVICES, STEPS, WEB3FORMS_KEY, WHATSAPP, whatsappLink, type Project,
} from '../data'
import { HeroMark } from './HeroMark'
import { Mark, Wordmark } from './Logo'

const Arrow = () => <span className="arrow" aria-hidden="true">→</span>
const ArrowOut = () => <span className="arrow arrow--out" aria-hidden="true">↗</span>

/** WhatsApp glyph. */
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.4-.3Z" />
  </svg>
)

/** Floating WhatsApp button. Hidden until a number is set in data.ts. */
export function WhatsAppFab() {
  if (!WHATSAPP) return null
  return (
    <a className="wa-fab" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
      <WhatsAppIcon className="wa-fab__icon" />
    </a>
  )
}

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

/* ---------- Section frame: small starred label, centred title, optional lede ---------- */
function Section({ id, num, label, title, lede, children, className = '' }: {
  id: string; num: string; label: string; title: string; lede?: ReactNode; children: ReactNode; className?: string
}) {
  return (
    <section className={`sec ${className}`} id={id}>
      <header className="sec__head reveal">
        <span className="sec__num"><Star className="sec__star" /> {num} · {label}</span>
        <h2>{title}</h2>
        {lede && <p className="sec__lede">{lede}</p>}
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
        <span>Bengaluru · {time} IST</span>
        <span className="status"><i /> Taking on projects for 2027</span>
      </div>

      <HeroMark />

      <h1 className="hero__title">A steady direction, and the strength to build&nbsp;on&nbsp;it.</h1>
      <p className="hero__intro">Software, branding and digital marketing from Bengaluru.</p>
      <div className="hero__ctas">
        <a className="btn btn--light" href="#contact">Start a project <Star className="btn__star" /></a>
        <a className="link" href="#work">See our work <Arrow /></a>
      </div>

      <Showcase />

      <div className="clients reveal">
        <p className="clients__label">Trusted by</p>
        <ul>{CLIENTS.map((c) => <li key={c}>{c}</li>)}</ul>
      </div>
    </section>
  )
}

/* ---------- Work: numbered list with a preview that follows the cursor ---------- */
const BARS = [32, 48, 41, 63, 58, 77, 86]

function Media({ kind }: { kind: NonNullable<Project['media']> }) {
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

const host = (url = '') => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

/**
 * Client sites in browser frames under the hero. The centre one links to the site;
 * the faded pages on either side slide into the centre when clicked.
 */
function Showcase() {
  const slides = PROJECTS.filter((p) => p.image)
  const n = slides.length
  const [active, setActive] = useState(0)
  const touchX = useRef<number | null>(null)
  const go = (i: number) => setActive(((i % n) + n) % n)

  // Position relative to the active slide: 0 centre, -1 left, 1 right, 2 tucked away behind
  const pos = (i: number) => {
    const d = (i - active + n) % n
    return d === 0 ? 0 : d === 1 ? 1 : d === n - 1 ? -1 : 2
  }

  return (
    <div
      className="showcase reveal"
      role="region"
      aria-roledescription="carousel"
      aria-label="Client websites"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(active - 1)
        if (e.key === 'ArrowRight') go(active + 1)
      }}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1))
        touchX.current = null
      }}
    >
      <div className="showcase__stage">
        {slides.map((p, i) => {
          const at = pos(i)
          const inner = (
            <>
              <div className="frame__bar">
                <span className="frame__dots"><i /><i /><i /></span>
                <span className="frame__url">{host(p.url)}</span>
                <span className="frame__live"><i /> live</span>
              </div>
              <img className="frame__shot" src={p.image} alt={at === 0 ? `${p.title} website` : ''} />
            </>
          )
          return (
            <div key={p.title} className="slide" data-pos={at} aria-hidden={at === 2}>
              {at === 0 ? (
                <a className="frame" href={p.url} target="_blank" rel="noopener noreferrer">{inner}</a>
              ) : (
                <button className="frame" type="button" tabIndex={at === 2 ? -1 : 0} onClick={() => go(i)} aria-label={`Show ${p.title}`}>
                  {inner}
                </button>
              )}
            </div>
          )
        })}
      </div>
      <div className="showcase__nav">
        <span className="showcase__name">{slides[active].title}</span>
        <div className="showcase__dots">
          {slides.map((p, i) => (
            <button key={p.title} type="button" aria-label={`Show ${p.title}`} aria-current={i === active} onClick={() => go(i)} />
          ))}
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ p, layout, flip = false }: { p: Project; layout: 'wide' | 'tall' | 'row'; flip?: boolean }) {
  return (
    <article className={`card card--${layout}${flip ? ' card--flip' : ''} reveal`}>
      <div className="card__media">
        {p.image ? <img src={p.image} alt={`${p.title} website`} loading="lazy" /> : <Media kind={p.media ?? 'site'} />}
      </div>
      <div className="card__info">
        <p className="card__kind">{p.kind}</p>
        <h3>{p.title}</h3>
        <p className="card__body">{p.body}</p>
        <div className="card__foot">
          {p.url ? (
            <a className="link" href={p.url} target="_blank" rel="noopener noreferrer">
              Visit site <ArrowOut />
            </a>
          ) : (
            <span className="card__note"><Star className="sec__star" /> {p.note}</span>
          )}
          {p.url && <span className="tag tag--live">Live</span>}
        </div>
      </div>
    </article>
  )
}

export function Work() {
  const [first, ...rest] = PROJECTS
  const pair = rest.slice(0, 2)
  const more = rest.slice(2)
  return (
    <Section id="work" num="01" label="Work" title="Selected work" lede="A few of the websites we have built for clients.">
      <div className="bento">
        <ProjectCard p={first} layout="wide" />
        {pair.map((p) => <ProjectCard key={p.title} p={p} layout="tall" />)}
        {more.map((p, i) => <ProjectCard key={p.title} p={p} layout="wide" flip={i % 2 === 0} />)}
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
      label="Services"
      title="Three disciplines, one team"
    >
      <div className="services">
        {SERVICES.map((s, i) => (
          <article key={s.title} className="service reveal">
            <span className="service__num">{String(i + 1).padStart(2, '0')}</span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <ul className="service__chips">{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
          </article>
        ))}
      </div>
      <p className="services__after reveal"><Star className="sec__star" /> After launch we stay on: hosting, updates and a short monthly report.</p>
    </Section>
  )
}

/* ---------- Client quotes ---------- */
export function Quotes() {
  return (
    <Section id="clients" num="03" label="Clients" title="What clients say">
      <div className="quotes">
        {QUOTES.map((q) => (
          <figure key={q.name} className="quote-card reveal">
            <Star className="quote-card__star" />
            <blockquote>{q.text}</blockquote>
            <figcaption><b>{q.name}</b><span>{q.role}</span></figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}

/* ---------- Process ---------- */
export function Process() {
  return (
    <Section id="process" num="04" label="Process" title="Ask first, then build">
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

/* ---------- Contact + footer ---------- */
const SERVICE_OPTIONS = ['Software', 'Branding', 'Marketing']

/**
 * Contact form, delivered by Web3Forms (web3forms.com), which emails each
 * message to the address the access key was made for. The visitor's email is
 * set as Reply-To, so replying in the inbox answers them directly.
 */
export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      const data = new FormData(form)
      const name = String(data.get('name') ?? '').trim()
      const company = String(data.get('company') ?? '').trim()
      // Sent as a plain form (not JSON), so the browser needs no extra preflight request
      const body = new FormData()
      body.set('access_key', WEB3FORMS_KEY)
      body.set('subject', `New enquiry from ${name}${company ? ` (${company})` : ''}`)
      body.set('from_name', 'The North Pillar website')
      body.set('name', name)
      body.set('email', String(data.get('email') ?? ''))
      body.set('company', company || '-')
      // Several checkboxes share one name; send them as one readable line
      body.set('services', data.getAll('services').join(', ') || '-')
      body.set('message', String(data.get('message') ?? ''))
      if (data.get('botcheck')) body.set('botcheck', 'true') // hidden field: only bots tick it
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body,
      })
      const reply = await res.json().catch(() => ({}))
      if (!res.ok || !reply.success) throw new Error('')
      form.reset()
      setStatus('sent')
    } catch {
      setError('That did not send.')
      setStatus('error')
    }
  }

  return (
    <Section
      id="contact" num="05" label="Contact" title="Start a project" className="contact"
      lede={<>Tell us what you need, or write to <a className="link" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}
    >
      {WHATSAPP && (
        <div className="contact__wa reveal">
          <a className="btn btn--wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="btn__wa" /> Connect on WhatsApp
          </a>
        </div>
      )}
      <dl className="facts reveal">
        {FACTS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
      <div className="contact__grid">
        {status === 'sent' ? (
          <div className="form form--done reveal is-in" role="status">
            <Star className="form__star" />
            <h3>Thank you.</h3>
            <p>We will be in touch within one working day.</p>
            <button type="button" className="link" onClick={() => setStatus('idle')}>Send another <Arrow /></button>
          </div>
        ) : (
          <form className="form reveal" name="contact" method="POST" onSubmit={submit}>
            <p className="form__trap"><label>Leave this empty <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" /></label></p>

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
                <p className="form__error" role="alert">{error} Please try again, or email {EMAIL}.</p>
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
              {c.links.map(([label, href]) => (
                <a key={label} href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{label}</a>
              ))}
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
