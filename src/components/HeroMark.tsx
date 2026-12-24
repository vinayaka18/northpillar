import { useEffect, useId, useRef } from 'react'
import { MARK } from '../logo'

/*
 * The hero monogram with a Vercel-style rim light, in brand colours:
 * a Jet Black mark lit at the edges in white.
 *
 * The light only reacts while the cursor is within ACTIVE_RADIUS of the
 * mark. Outside that circle it eases back to an even glow from the centre.
 *
 * On touch screens there is no cursor, so the light slowly circles the mark
 * on its own, lighting one edge at a time. A finger on the logo pulls the
 * light under it, and when the finger lifts the light carries on circling.
 *
 * Layers, bottom to top:
 *   1. ambient halo: a faint, even white glow all round the mark
 *   2. directed light: a brighter halo + thin rim, masked by a radial
 *      gradient that sits on the side of the mark nearest the cursor
 *   3. the mark itself, in near-black, which hides the inner part of
 *      the light so only the edges (and the N's diagonal gap) shine
 *
 * The light's position is written straight to the SVG attributes in a
 * requestAnimationFrame loop, so moving the mouse never re-renders React.
 */

const W = 240
const H = 110.71
const CX = W / 2
const CY = H / 2
const PAD = 80 // room around the artwork so the blur is never clipped
const REACH = 140 // how far from the centre the light may travel (SVG units)
const R_FOCUS = 130 // light radius while following the cursor
const R_REST = 300 // light radius at rest: wide enough to light every edge evenly
const ACTIVE_RADIUS = 210 // cursor must be this close to the centre (SVG units, ≈ 1.75× the mark's half-width)
const ORBIT_MS = 7000 // touch screens: one full circle of the light
const ORBIT_RX = 115 // touch screens: the circle's size, wider than tall like the mark
const ORBIT_RY = 62
const R_ORBIT = 150 // touch screens: light radius while circling

const JET = '#111111'
const LIGHT = '#FFFFFF'

export function HeroMark() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const svgRef = useRef<SVGSVGElement>(null)
  const lightRef = useRef<SVGRadialGradientElement>(null)
  const ambientRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    const light = lightRef.current
    const ambient = ambientRef.current
    if (!svg || !light || !ambient) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const touchScreen = window.matchMedia('(hover: none)').matches

    const cur = { x: CX, y: CY, r: R_REST }
    const tgt = { x: CX, y: CY, r: R_REST }
    let inside = false
    let raf = 0
    let visible = true

    const write = () => {
      light.setAttribute('cx', cur.x.toFixed(2))
      light.setAttribute('cy', cur.y.toFixed(2))
      light.setAttribute('r', cur.r.toFixed(2))
      // Background glow drifts a little toward the light, in screen pixels
      const scale = svg.getBoundingClientRect().width / (W + PAD * 2)
      ambient.style.transform = `translate(${((cur.x - CX) * scale * 0.35).toFixed(1)}px, ${((cur.y - CY) * scale * 0.35).toFixed(1)}px)`
    }

    if (reduce) { write(); return }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' && !touchScreen) return
      const ctm = svg.getScreenCTM()
      if (!ctm) return
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse())
      const dx = p.x - CX
      const dy = p.y - CY
      const dist = Math.hypot(dx, dy) || 1
      inside = dist <= ACTIVE_RADIUS
      if (!inside) return
      const k = Math.min(dist, REACH) / dist
      tgt.x = CX + dx * k
      tgt.y = CY + dy * k
      // The closer the cursor, the tighter the light
      tgt.r = R_FOCUS + dist * 0.15
    }
    const onLeave = () => { inside = false }
    const onLift = (e: PointerEvent) => { if (e.pointerType === 'touch') inside = false }

    const tick = () => {
      if (!inside) {
        if (touchScreen) {
          // Circle the mark, starting from the top left
          const a = (performance.now() / ORBIT_MS) * Math.PI * 2 + Math.PI * 1.15
          tgt.x = CX + Math.cos(a) * ORBIT_RX
          tgt.y = CY + Math.sin(a) * ORBIT_RY
          tgt.r = R_ORBIT
        } else {
          tgt.x = CX; tgt.y = CY; tgt.r = R_REST
        }
      }
      const ease = inside ? 0.12 : touchScreen ? 0.06 : 0.04
      cur.x += (tgt.x - cur.x) * ease
      cur.y += (tgt.y - cur.y) * ease
      cur.r += (tgt.r - cur.r) * ease
      write()
      raf = visible ? requestAnimationFrame(tick) : 0
    }

    // Stop animating while the hero is off screen
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !raf) raf = requestAnimationFrame(tick)
    })
    io.observe(svg)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onMove, { passive: true })
    window.addEventListener('pointerup', onLift, { passive: true })
    window.addEventListener('pointercancel', onLift, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onMove)
      window.removeEventListener('pointerup', onLift)
      window.removeEventListener('pointercancel', onLift)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  const id = (s: string) => `${uid}-${s}`
  const url = (s: string) => `url(#${id(s)})`
  const box = { x: -PAD, y: -PAD, width: W + PAD * 2, height: H + PAD * 2 }

  return (
    <div className="hero__mark" aria-hidden="true">
      <div className="hero__glow" ref={ambientRef} />
      <svg ref={svgRef} viewBox={`${box.x} ${box.y} ${box.width} ${box.height}`} overflow="visible">
        <defs>
          <path id={id('np')} d={MARK[0]} />
          <filter id={id('halo')} filterUnits="userSpaceOnUse" {...box}>
            <feGaussianBlur stdDeviation="10" />
          </filter>
          <filter id={id('mid')} filterUnits="userSpaceOnUse" {...box}>
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <filter id={id('rim')} filterUnits="userSpaceOnUse" {...box}>
            <feGaussianBlur stdDeviation="1.4" />
          </filter>
          <radialGradient id={id('light')} ref={lightRef} gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={R_REST}>
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.35" stopColor="#fff" stopOpacity="0.45" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id={id('mask')} maskUnits="userSpaceOnUse" {...box}>
            <rect {...box} fill={url('light')} />
          </mask>
        </defs>

        {/* 1. ambient halo */}
        <use href={`#${id('np')}`} fill={LIGHT} filter={url('halo')} opacity="0.12" />

        {/* 2. directed light */}
        <g mask={url('mask')}>
          <use href={`#${id('np')}`} fill={LIGHT} filter={url('halo')} />
          <use href={`#${id('np')}`} fill={LIGHT} filter={url('mid')} opacity="0.8" />
          <use href={`#${id('np')}`} fill={LIGHT} filter={url('rim')} />
        </g>

        {/* 3. the mark */}
        <use href={`#${id('np')}`} fill={JET} />
        <use href={`#${id('np')}`} fill="none" stroke={LIGHT} strokeOpacity="0.08" strokeWidth="0.6" />
      </svg>
    </div>
  )
}
