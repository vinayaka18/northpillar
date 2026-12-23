// Placeholder content for the preview. Replace with real clients, work and results.

export const NAV = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#cases', label: 'Case studies' },
  { href: '#process', label: 'How we work' },
  { href: '#contact', label: 'Contact' },
]

export const HERO_LINES = [
  'For software that ships',
  'For brands people remember',
  'For marketing you can measure',
]

export const CLIENTS = [
  { name: 'Kaveri Foods', style: 'serif' },
  { name: 'HALLI MART', style: 'caps' },
  { name: 'indus/ledger', style: 'mono' },
  { name: 'nimbus health', style: 'round' },
  { name: 'TARA LIVING', style: 'caps client--wide' },
  { name: 'Ashwa Motors', style: 'serif' },
]

export type Project = {
  title: string
  body: string
  tags: string[]
  media: 'app' | 'brand' | 'chart' | 'site'
  large?: boolean
}

export const PROJECTS: Project[] = [
  { title: 'Kaveri Foods ordering app', body: 'A mobile ordering flow for a regional food brand, built so a repeat order takes three taps.', tags: ['Software', '2026'], media: 'app', large: true },
  { title: 'Tara Living identity', body: 'A name, mark and packaging system for a home goods label.', tags: ['Branding', '2026'], media: 'brand' },
  { title: 'Nimbus Health search campaign', body: 'Search and landing pages for a diagnostics chain opening in two new cities.', tags: ['Marketing', '2025'], media: 'chart' },
  { title: 'Indus Ledger dashboard', body: 'An accounts dashboard for small manufacturers that replaces a weekly spreadsheet export.', tags: ['Software', 'Branding', '2025'], media: 'site', large: true },
]

export const SERVICES = [
  {
    title: 'Software development',
    body: 'Where do your customers drop off? We build web and mobile products around that answer, then keep improving them after launch.',
    items: ['Web apps and storefronts', 'iOS and Android apps', 'Internal tools and dashboards', 'Hosting and maintenance'],
  },
  {
    title: 'Branding',
    body: 'Can someone describe your business after seeing it once? We shape names, marks and systems that hold up from a business card to a signboard.',
    items: ['Naming and positioning', 'Logo and identity systems', 'Packaging and print', 'Brand guidelines'],
  },
  {
    title: 'Digital marketing',
    body: 'Which channel actually brings paying customers? We test, measure and put the budget where the results are.',
    items: ['Search and paid social', 'Content and SEO', 'Landing pages', 'Reporting you can read'],
  },
]

export const FEATURED_CASE = {
  client: 'Kaveri Foods',
  area: 'Software',
  title: 'Why were customers leaving at the payment step?',
  body: 'We watched twenty customers order on their phones. Most paused at the address form, not the payment. We cut it to one screen with a saved-address default and rebuilt the checkout around UPI.',
  stats: [
    { label: 'Checkout completion', value: '+00%' },
    { label: 'Time to order', value: '00s' },
    { label: 'Repeat orders', value: '0.0×' },
  ],
}

export const CASES = [
  { client: 'Tara Living', area: 'Branding', title: 'Could a shopper spot the brand on a crowded shelf?', body: 'A single Brass-coloured band across every pack, tested in-store before print.' },
  { client: 'Nimbus Health', area: 'Marketing', title: 'Which search terms booked a test, not just a click?', body: 'Budget moved to six intent-led keywords, each with its own city landing page.' },
  { client: 'Halli Mart', area: 'Software', title: 'Can customers find a blue kurta by typing those two words?', body: 'We fixed search before touching the homepage. Typos, Kannada spellings and colours now resolve.' },
]

export const STEPS = [
  { title: 'Ask', body: 'We start with the question your customers are already asking, and find where they pause.' },
  { title: 'Decide', body: 'We agree on one change worth making first, and how we will know it worked.' },
  { title: 'Build', body: 'Design, code and copy move together in short cycles you can review every week.' },
  { title: 'Measure', body: 'We report what changed, when and for whom, then pick the next step.' },
]

export const FOOTER_COLS = [
  { title: 'Work', links: [['Projects', '#work'], ['Case studies', '#cases'], ['Services', '#services']] },
  { title: 'Company', links: [['How we work', '#process'], ['Careers', '#contact'], ['Contact', '#contact']] },
  { title: 'Follow', links: [['Instagram', '#'], ['LinkedIn', '#'], ['X', '#']] },
]

export const EMAIL = 'hello@thenorthpillar.com'
