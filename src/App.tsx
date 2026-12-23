import { useEffect } from 'react'
import { Cases, Contact, Faq, Footer, Hero, Nav, Pillar, Process, Services, Work } from './components/Sections'

/** Fade blocks in as they scroll into view, with a small stagger inside each group. */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        const el = e.target as HTMLElement
        const sibs = [...(el.parentElement?.children ?? [])].filter((c) => c.classList.contains('reveal'))
        el.style.transitionDelay = `${Math.max(0, sibs.indexOf(el)) * 70}ms`
        el.classList.add('is-in')
        io.unobserve(el)
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export default function App() {
  useReveal()
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main" className="page">
        <Pillar />
        <Hero />
        <Work />
        <Services />
        <Cases />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
