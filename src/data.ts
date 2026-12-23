// Placeholder content for the preview. Replace with real clients, work and results.
// Keep it short: one idea per line.

export const NAV = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
]

export const CLIENTS = ['Kaveri Foods', 'Halli Mart', 'Indus Ledger', 'Nimbus Health', 'Tara Living', 'Ashwa Motors']

export type Project = {
  title: string
  tags: string[] // discipline(s), then year last
  media: 'app' | 'brand' | 'chart' | 'site'
  status: 'Live' | 'In build' | 'Retainer'
}

export const PROJECTS: Project[] = [
  { title: 'Kaveri Foods ordering app', tags: ['Software', '2026'], media: 'app', status: 'Live' },
  { title: 'Tara Living identity', tags: ['Branding', '2026'], media: 'brand', status: 'In build' },
  { title: 'Nimbus Health campaign', tags: ['Marketing', '2025'], media: 'chart', status: 'Retainer' },
  { title: 'Indus Ledger dashboard', tags: ['Software', '2025'], media: 'site', status: 'Live' },
]

export const SERVICES = [
  { title: 'Software', body: 'Web and mobile products, built and maintained.', items: ['Web apps', 'Mobile apps', 'Dashboards'] },
  { title: 'Branding', body: 'Names, marks and systems that hold up everywhere.', items: ['Identity', 'Packaging', 'Guidelines'] },
  { title: 'Marketing', body: 'Channels tested and measured, budget where it works.', items: ['Search and social', 'SEO', 'Landing pages'] },
]

export const FEATURED_CASE = {
  client: 'Kaveri Foods',
  area: 'Software',
  title: 'Why were customers leaving at checkout?',
  body: 'The address form, not the payment. We cut it to one screen.',
  stats: [
    { label: 'Checkout completion', value: '+00%' },
    { label: 'Time to order', value: '00s' },
    { label: 'Repeat orders', value: '0.0×' },
  ],
}

export const STEPS = [
  { title: 'Ask', body: 'Find where customers pause.' },
  { title: 'Decide', body: 'Pick one change worth making.' },
  { title: 'Build', body: 'Ship in weekly cycles.' },
  { title: 'Measure', body: 'Report what changed. Repeat.', ongoing: true },
]

export const FAQ = [
  { q: 'How long does a project take?', a: 'Most websites and identities take four to eight weeks.' },
  { q: 'Do we own what you build?', a: 'Yes. Code, designs and brand files live in your accounts.' },
  { q: 'What does it cost?', a: 'After a first call, we send a fixed price for the first phase.' },
]

export const FOOTER_COLS = [
  { title: 'Studio', links: [['Work', '#work'], ['Services', '#services'], ['Process', '#process']] },
  { title: 'Follow', links: [['Instagram', '#'], ['LinkedIn', '#'], ['X', '#']] },
]

export const EMAIL = 'hello@thenorthpillar.com'
