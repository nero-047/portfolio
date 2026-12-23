# nero — Rishi Gurung's portfolio

The personal site of **Rishi Gurung** (`nero`). Live at **<https://nero.is-a.dev>**.

The design is a newspaper broadsheet: a front page, an evidence file of selected
work, and a case file for each exhibit. The layout, type and effects are ported from
[roberttran.com.au](https://www.roberttran.com.au/); every word and fact is Rishi's,
drawn from the résumé and checked against the project repositories.

---

## What this is

A static, prerendered site. Every page is HTML on disk before a visitor arrives.
No database, no CMS, no server: publishing is `git commit` + a build.

| Route | Page |
|---|---|
| `/` | Front page: masthead, hero, Selected Works, Lab Report, Career Ledger, Letters & Commissions |
| `/case-files/<slug>` | One case file per exhibit |
| anything else | "Missing Person" 404 notice |

## Architecture

| | |
|---|---|
| Framework | Nuxt 4 (Vue 3, TypeScript) |
| Rendering | `nuxt generate` — full static prerender, `nitro.preset: 'static'`, routes found by crawling from `/` |
| Content | [`app/config/exhibits.ts`](app/config/exhibits.ts) — every exhibit and its case file, the single source for both pages |
| Styling | [`app/assets/css/broadsheet.css`](app/assets/css/broadsheet.css) for shared tokens and parts; page-specific rules in each page's scoped `<style>` |
| Layout | [`app/layouts/default.vue`](app/layouts/default.vue) — fonts, paper grain, rough-stamp filter, magnifier cursor, reveal-on-scroll |
| Hosting | Cloudflare Pages (see [`DEPLOYMENT.md`](DEPLOYMENT.md)) |

The production origin lives in [`app/config/site.json`](app/config/site.json) and
nowhere else. It is read by `app/config/site.ts` (canonical URLs, Open Graph, JSON-LD)
and by [`scripts/generate-sitemap.mjs`](scripts/generate-sitemap.mjs) (sitemap, robots).

`content/` holds Rishi's longer project write-ups. They are not wired into the site
directly; the case files in `exhibits.ts` are written from them.

## Development

```bash
npm install          # also runs nuxt prepare
npm run dev          # http://localhost:3000
npm run build        # sitemap + nuxt generate → .output/public
npm run preview      # wrangler pages dev on the built output
npm run deploy       # build, then wrangler pages deploy
npm run typecheck    # vue-tsc across the app, server and config
```

`npm run sitemap` regenerates `public/sitemap.xml` and `public/robots.txt` on their own.

## Deployment

Static output in `.output/public`, deployed to Cloudflare Pages. Full details,
including caching headers and the custom domain, are in [`DEPLOYMENT.md`](DEPLOYMENT.md).
