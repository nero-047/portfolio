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
  npm: 'https://www.npmjs.com/~nero-047',
  x: 'https://x.com/047nero',
  xHandle: '@047nero'
} as const

/** Open Graph / Twitter card. 1200×630 broadsheet front page with the halftone portrait. */
export const social = {
  image: '/images/social/card.png',
  alt: 'The Rishi Gurung Times: Rishi Gurung, Software Engineer at Prudence Technology. Builds a multi-tenant CRM alone, from database to Android app. Halftone portrait in a dark suit.',
  width: 1200,
  height: 630
} as const
