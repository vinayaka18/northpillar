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
  kind: string // discipline · sector
  body: string
  media: 'app' | 'brand' | 'chart' | 'site'
  status: 'Live' | 'In build' | 'Retainer'
  year: string
  stats?: { value: string; label: string }[]
}

export const PROJECTS: Project[] = [
  {
    title: 'Kaveri Foods', kind: 'Software · Food delivery', media: 'app', status: 'Live', year: '2026',
    body: 'Customers were leaving at the address form. We cut checkout to one screen.',
    stats: [{ value: '+00%', label: 'Checkout completion' }, { value: '00s', label: 'Time to order' }, { value: '0.0×', label: 'Repeat orders' }],
  },
  { title: 'Tara Living', kind: 'Branding · Furniture', media: 'brand', status: 'In build', year: '2026', body: 'A name, mark and packaging system for a furniture label going national.' },
  { title: 'Nimbus Health', kind: 'Marketing · Clinics', media: 'chart', status: 'Retainer', year: '2025', body: 'Search and social for six clinics, reported every month.' },
  { title: 'Indus Ledger', kind: 'Software · Finance', media: 'site', status: 'Live', year: '2025', body: 'A dashboard that turns daily ledgers into one clear view.' },
]

export const SERVICES = [
  { title: 'Software', body: 'Web and mobile products, built and maintained.', items: ['Web apps', 'Mobile apps', 'Dashboards'] },
  { title: 'Branding', body: 'Names, marks and systems that hold up everywhere.', items: ['Identity', 'Packaging', 'Guidelines'] },
  { title: 'Marketing', body: 'Channels tested and measured, budget where it works.', items: ['Search and social', 'SEO', 'Landing pages'] },
]

export const QUOTES = [
  { text: 'They asked better questions in the first call than our last agency did in a year.', name: 'Ananya R.', role: 'Founder, Kaveri Foods' },
  { text: 'We change prices and photos ourselves now. Nothing waits on a developer.', name: 'Rahul M.', role: 'Operations, Halli Mart' },
]

export const FACTS = [
  ['Reply', 'Within two working days'],
  ['Studio', 'Bengaluru, India'],
  ['Languages', 'English, Kannada, Hindi'],
]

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
