// Build-time: writes public/sitemap.xml and public/robots.txt. No runtime server involved.
import { promises as fs, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
// Single source of truth for the production origin, shared with app/config/site.ts.
const SITE_URL = JSON.parse(readFileSync(path.join(root, 'app', 'config', 'site.json'), 'utf8')).origin
// Case files are TypeScript data: read their slugs straight from the config.
const CASE_FILE_ROUTES = [...readFileSync(path.join(root, 'app', 'config', 'exhibits.ts'), 'utf8').matchAll(/^    slug: '([a-z0-9-]+)',$/gm)]
  .map((m) => `/case-files/${m[1]}`)
const ROUTES = ['/', ...CASE_FILE_ROUTES]

const xmlEscape = (s) => String(s).replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c])

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  ROUTES.map((r) => `  <url>\n    <loc>${xmlEscape(SITE_URL + r)}</loc>\n  </url>\n`).join('') +
  `</urlset>\n`
await fs.writeFile(path.join(root, 'public', 'sitemap.xml'), sitemap)
await fs.writeFile(path.join(root, 'public', 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
console.log(`[sitemap] ${ROUTES.length} URLs`)
