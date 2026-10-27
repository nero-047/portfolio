import siteJson from './site.json'

/**
 * Production origin. Declared once in site.json because two consumers need it:
 * this module (canonical URLs, Open Graph, JSON-LD) and the Node build
 * script (sitemap, robots). Never hardcode the origin anywhere else.
 */
export const origin = siteJson.origin

export const site = {
  name: 'Rishi Gurung',
  /** Internet identity / wordmark. The professional name above is never replaced by it. */
  wordmark: 'nero',
  handle: 'nero',
  role: 'Software Engineer',
  company: 'Prudence Technology',
  location: 'Delhi, India',
  url: origin,
  email: 'rishigurung47@gmail.com',
  github: 'https://github.com/nero-047',
  githubHandle: '@nero-047',
  linkedin: 'https://www.linkedin.com/in/rishi-gurung-349218316',
  x: 'https://x.com/047nero',
  xHandle: '@047nero'
} as const

/** Open Graph / Twitter card. 1200×630 composition built from the real F1-75 poster. */
export const social = {
  image: '/images/social/card.png',
  alt: 'nero. — Rishi Gurung, software engineer. A Ferrari F1-75 rendered in three-quarter view on a warm paper background.',
  width: 1200,
  height: 630
} as const
