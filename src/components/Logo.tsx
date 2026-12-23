import type { SVGProps } from 'react'
import { LOCKUP, MARK, WORD } from '../logo'

type P = SVGProps<SVGSVGElement>

/** NP monogram. Inherits colour from `color` (fill: currentColor). */
export const Mark = (p: P) => (
  <svg viewBox="0 0 240 110.71" fill="currentColor" aria-hidden="true" {...p}>
    {MARK.map((d) => <path key={d.slice(0, 16)} d={d} />)}
  </svg>
)

/** "THE NORTH PILLAR" wordmark, cropped tight to the lettering. */
export const Wordmark = (p: P) => (
  <svg viewBox="0 48.4 240 13.9" fill="currentColor" aria-hidden="true" {...p}>
    {WORD.map((d) => <path key={d.slice(0, 16)} d={d} />)}
  </svg>
)

/** Stacked signature: monogram over wordmark. */
export const Lockup = (p: P) => (
  <svg viewBox="0 0 240 126.1" fill="currentColor" role="img" aria-label="The North Pillar" {...p}>
    {LOCKUP.map((d) => <path key={d.slice(0, 16)} d={d} />)}
  </svg>
)
