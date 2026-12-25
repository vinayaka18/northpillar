// Site content. Keep it short: one idea per line.

export const NAV = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
]

export const CLIENTS = ['Grow Soccial', 'Kala Studio', 'Kyurio', 'NKB Shot Fifty', 'Grafitec', 'Innovative Multiplex', 'India Wins']

export type Project = {
  title: string
  kind: string // what we made · who it is for
  body: string
  image?: string // screenshot in public/work
  media?: 'app' | 'brand' | 'chart' | 'site' // drawn placeholder when there is no screenshot
  url?: string
  note?: string // a fact from the client, shown instead of a link
}

export const PROJECTS: Project[] = [
  {
    title: 'NKB Shot Fifty', kind: 'Website · Podcast and content studio',
    body: 'A website for a podcast and content studio in HSR Layout, Bengaluru: spaces, services and bookings in one place.',
    image: 'work/nkbshotfifty.jpg', url: 'https://www.nkbshotfifty.com/',
  },
  {
    title: 'Innovative Multiplex', kind: 'Website · Cinema',
    body: 'Now showing, coming soon and private bookings for a multiplex, with tickets a tap away.',
    image: 'work/innovativemultiplex.jpg', url: 'https://innovativemultiplex.com/',
  },
  {
    title: 'Grafitec', kind: 'Website · Branding agency',
    body: 'A bold, image-led website for a branding agency.',
    image: 'work/grafitec.jpg', url: 'https://grafitec.in/',
  },
  {
    title: 'India Wins', kind: 'Online store · Defence merchandise',
    body: 'An online store for defence decor and merchandise: Army, Navy and Air Force collections, calendars and pre-orders, with search and a cart.',
    image: 'work/indiawins.jpg', url: 'https://indiawins.co.in/',
  },
]

export const SERVICES = [
  { title: 'Software', body: 'Web and mobile products, built and maintained.', items: ['Web apps', 'Mobile apps', 'Dashboards'] },
  { title: 'Branding', body: 'Names, marks and systems that hold up everywhere.', items: ['Identity', 'Packaging', 'Guidelines'] },
  { title: 'Marketing', body: 'Channels tested and measured, budget where it works.', items: ['Search and social', 'SEO', 'Landing pages'] },
]

export const QUOTES = [
  {
    text: 'One of our clients needed a landing page to collect data for a premium TV show. The client was satisfied with the work … and Manas was able to deliver the final version in less than 2 days.',
    name: 'Grow Soccial', role: 'Digital marketing agency, Bengaluru',
  },
  {
    text: 'We at Kala Studio hereby appreciate the prompt response to a problem related to the company website and domain. Manas was quick in understanding the problem and solved it within a couple of hours.',
    name: 'Abhishek Narayanan', role: 'Kala Studio',
  },
  {
    text: 'Mr. Manas’s approach to developing the Kyurio website was smooth, fast, and flexible. He was able to incorporate all the features we discussed and accommodate every customisation we requested, ensuring the website met our requirements perfectly.',
    name: 'Kyurio', role: 'Website',
  },
  {
    text: 'Mr. Manas Mahanand and his team developed our online store and launched it on 30th October, as promised. Throughout the project, Manas was readily available, quick to respond to our queries, and attentive to our requirements.',
    name: 'Rama Rao', role: 'India Wins',
  },
]

export const FACTS = [
  ['Reply', 'Within one working day'],
  ['Studio', 'Bengaluru, India'],
  ['Languages', 'English, Kannada, Hindi'],
]

export const STEPS = [
  { title: 'Ask', body: 'Find where customers pause.' },
  { title: 'Decide', body: 'Pick one change worth making.' },
  { title: 'Build', body: 'Ship in weekly cycles.' },
  { title: 'Measure', body: 'Report what changed. Repeat.', ongoing: true },
]

export const FOOTER_COLS = [
  { title: 'Studio', links: [['Work', '#work'], ['Services', '#services'], ['Process', '#process']] },
  {
    title: 'Follow',
    links: [
      ['Instagram', 'https://www.instagram.com/thenorthpillar/'],
      ['LinkedIn', 'https://www.linkedin.com/company/144285938'],
      ['X', 'https://x.com/thenorthpillar'],
    ],
  },
]

export const EMAIL = 'social@thenorthpillar.com'

// Web3Forms access key for the contact form (web3forms.com). Messages go to the
// email address the key was created for. This key is meant to be public.
export const WEB3FORMS_KEY = 'e6f99104-a256-4d0d-8f47-46ba5c97f2e5'

// WhatsApp number in international format, digits only (for example 919876543210).
// The WhatsApp buttons stay hidden when this is empty.
export const WHATSAPP = '917022288908'
export const whatsappLink = (text = 'Hi, I would like to talk about a project.') =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`
