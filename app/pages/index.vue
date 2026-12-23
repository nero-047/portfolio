<script setup lang="ts">
import { personLd, profileLd, websiteLd } from '~/composables/usePageSeo'
import { exhibits, type Exhibit } from '~/config/exhibits'
import { icons } from '~/utils/icons'
import { replayIntro, whenIntroDone } from '~/utils/intro'
import { site } from '~/config/site'

// Going home from a case file slides back (see the view-transition rules in broadsheet.css).
definePageMeta({ viewTransition: { enabled: true, toTypes: ['nav-back'] } })

usePageSeo({
  title: 'Rishi Gurung - Software Engineer, Delhi',
  description: 'Rishi Gurung, software engineer in Delhi. Sole developer of NavCRM, a multi-tenant CRM in internal production use (NestJS API, Next.js web app, React Native Android app), and co-developer of the NAVFarm farm ERP.',
  path: '/', suffix: false, jsonLd: [profileLd, personLd, websiteLd]
})

const { email, github, linkedin, x } = site

const nav = [{ href: '#work', label: 'Work' }, { href: '#stack', label: 'Stack' }, { href: '#career', label: 'Career' }, { href: '#contact', label: 'Contact' }]
const menuOpen = ref(false)
// Scroll-spy: underline the nav link for the section currently under the sticky bar.
const active = ref('')
function onScroll() {
  const line = 120
  let current = ''
  for (const item of nav) {
    const el = document.querySelector(item.href)
    if (el && el.getBoundingClientRect().top <= line) current = item.href
  }
  active.value = current
}

// Proof first, all from the résumé: the four numbers a recruiter should leave with.
const facts = [
  ['Sole dev', 'NavCRM · API, web and Android'], ['2 platforms', 'Multi-tenant · in production use'],
  ['Top 3%', 'SIH 2023 · of 44,000+ teams'], ['6.5s → <3s', 'navfarm.com average load']
]

const featured = exhibits.filter(e => e.featured)
const [lead, ...exhibitGrid] = featured as [Exhibit, ...Exhibit[]]
// Smaller exhibits: listed in one line under the grid, each keeping its case file.
const alsoOnFile = exhibits.filter(e => !e.featured)
const delay = (ms: number) => (ms ? { '--rv-delay': `${ms}ms` } : undefined)
// Shared with the case file's figure, so the print morphs between the two pages.
const printTransition = (slug: string) => ({ viewTransitionName: `exhibit-${slug}`, viewTransitionClass: 'morph' })

// Each edition is dated the day it is printed (built), in Delhi time. Kept in state so
// the prerendered date and the hydrated one never disagree.
const dateline = useState('edition-date', () => new Intl.DateTimeFormat('en-GB', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata'
}).format(new Date()).replace(/,/g, ''))
const editionYear = computed(() => dateline.value.split(' ').at(-1))
// The dateline types itself out once the intro hands over (reduced motion: shown whole).
const typed = ref(dateline.value.length)
let stopDateline = () => {}

const stack = [
  ['TypeScript', 'TS', 'Most days', 'Primary tool'], ['Next.js', 'NEXT', 'Most days', 'Primary tool'],
  ['NestJS', 'NEST', 'Most days', 'Primary tool'], ['MySQL', 'SQL', 'Most days', 'Primary tool'],
  ['React Native', 'RN', 'NavCRM Android', 'Comfortable'], ['Drizzle ORM', 'DRZ', 'In projects', 'Comfortable'],
  ['Nuxt 4 + Vue 3', 'NUXT', 'Jemero', 'Comfortable'], ['Hono', 'HONO', 'Jemero', 'Comfortable'],
  ['PostgreSQL', 'PG', 'JSONB·partitions·FTS', 'Comfortable'], ['Redis · BullMQ', 'RDS', 'create-nero-saas', 'Comfortable'],
  ['JWT · SSO · 2FA · RBAC', 'SEC', 'Tenant isolation', 'Comfortable'], ['Socket.IO', 'WS', 'Real-time', 'Comfortable'],
  ['OpenAI · LangChain', 'AI', 'Tool calling·speech-to-text', 'Comfortable'], ['Vitest · Jest · Playwright', 'TEST', 'NavCRM·Jemero', 'Comfortable'],
  ['Docker · GitHub Actions', 'CI', 'CI/CD', 'Comfortable'], ['Cloudflare', 'CF', 'Pages·CDN', 'Comfortable'], ['Nx monorepos', 'NX', 'NAVFarm·Jemero', 'Comfortable'],
  ['Linux & IIS', 'OPS', 'Deployments', 'Comfortable'], ['AWS', 'AWS', 'Academy courses', 'Coursework'],
  ['Python · C++', 'PY', 'FastAPI·SIH', 'Working use'],
  ['Java', 'JAVA', 'Self-study', 'Learning'], ['Spring Boot', 'SPRG', 'Self-study', 'Learning']
]

const career = [
  ['May 2026 – Now', 'Software Developer', 'Prudence Technology', 'Sole developer of NavCRM, a multi-tenant CRM in internal production use: NestJS and Drizzle API, Next.js web app, React Native Android app, separate operator and tenant databases, SSO, 2FA and role-based access. Wrote the test suites for all three, and CI gates that run lint, build and tests on every API and web pull request. Co-develops NAVFarm in a team of two and built its voice assistant. Owns code review, releases and deployments.'],
  ['Jan – Apr 2026', 'Mobile App Developer Intern', 'Prudence Technology', 'Built the first NavCRM prototype alone (APIs, web and mobile screens, login) and revised it from user feedback. Built consultingprudence.com and its booking chatbot on the OpenAI API, with tool calling and LangChain.'],
  ['Oct – Dec 2025', 'Contract Web Developer', 'NAVFarm', 'Rebuilt navfarm.com solo from a static HTML export. Cut average load time from about 6.5s to under 3s with a Cloudflare CDN, caching and lazy loading. Added an ROI calculator and lead forms that write to Google Sheets.'],
  ['2022 – 2026', 'B.Tech, Computer Science & Engineering', 'Chandigarh Engineering College (CGC Landran)', 'Smart India Hackathon 2023 grand finalist, about the top 3% of 44,000+ teams. 1st place, Coding Blocks Web Development Competition 2022. AWS Academy certificates in Cloud Foundations and Data Engineering.']
]

const desk = [
  { label: 'Direct line', value: email, href: `mailto:${email}`, note: 'For roles and contracts.' },
  { label: 'The Desk', value: 'Delhi, India', note: 'IST · UTC+5:30.' },
  { label: 'Availability', value: 'Open to engineering roles', note: 'Full-time at Prudence Technology. Open to backend and full-stack software engineering roles.' }
]

// There is no server, so the form writes the email and hands it to the visitor's mail app.
const letterOpened = ref(false)
function sendLetter(e: Event) {
  const data = new FormData(e.target as HTMLFormElement)
  const field = (name: string) => String(data.get(name) ?? '').trim()
  const subject = field('subject') || `A letter from ${field('name')}`
  const body = `${field('message')}\n\n${field('name')}\n${field('email')}`
  window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\r?\n/g, '\r\n'))}`
  letterOpened.value = true
}
const copied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | undefined
async function copyEmail() {
  try { await navigator.clipboard.writeText(email) } catch { return }
  copied.value = true
  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => { copied.value = false }, 2000)
}

onMounted(() => {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stopDateline = whenIntroDone(() => {
      let start = 0
      const step = (now: number) => {
        if (!start) start = now
        const t = Math.min(1, (now - start) / 600)
        typed.value = Math.round(t * dateline.value.length)
        if (t < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    })
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => {
  clearTimeout(copyTimer)
  stopDateline()
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <div class="page">
    <RtIntro />

    <!-- Masthead -->
    <header class="mh">
      <div class="wrap-rt">
        <div class="mh__strap"><div>Delhi, India</div><div class="mh__c">The Investigation Edition</div><div class="mh__r">Est. 2023</div></div>
        <h1 class="mh__title">Rishi Gurung<small>The Personal Record of a Software Engineer</small></h1>
        <div class="mh__date">
          <span class="dateline"><span class="dateline__ghost">{{ dateline }}</span><span class="dateline__ink" aria-hidden="true">{{ dateline.slice(0, typed) }}</span></span><i /><span>Vol. IV</span><i /><span>Selected Works &amp; Notes</span><i /><span>Price: One Coffee</span>
        </div>
      </div>
    </header>

    <!-- Sticky nav -->
    <div class="navbar" style="view-transition-name: site-header">
      <div class="wrap-rt">
        <nav class="navbar__nav" aria-label="Main">
          <a class="navbar__brand" href="#top">Rishi Gurung</a>
          <div class="navbar__desk">
            <a v-for="item in nav" :key="item.href" class="navbar__link" :class="{ 'is-active': active === item.href }" :href="item.href">{{ item.label }}</a>
            <a class="btn btn--sm" href="#contact">Get in touch</a>
          </div>
          <div class="navbar__mob">
            <a class="btn btn--sm navbar__hire" href="#contact">Get in touch</a>
            <button type="button" class="burger" :class="{ 'is-open': menuOpen }" :aria-label="menuOpen ? 'Close menu' : 'Open menu'" :aria-expanded="menuOpen" aria-controls="rt-menu" @click="menuOpen = !menuOpen">
              <span /><span /><span />
            </button>
          </div>
        </nav>
        <div id="rt-menu" class="menu" :class="{ 'is-open': menuOpen }" :inert="!menuOpen">
          <div class="menu__inner">
            <a v-for="item in nav" :key="item.href" class="menu__link" :href="item.href" @click="menuOpen = false">
              <span>{{ item.label }}</span>
              <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path :d="icons.arrow" /></svg>
            </a>
            <div class="menu__cta"><a class="btn btn--md" href="#contact" @click="menuOpen = false">Get in touch →</a></div>
            <div class="menu__meta">
              <span>Delhi, IN</span>
              <span><svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path :d="icons.github" /></svg><a :href="github" target="_blank" rel="noopener noreferrer">github.com/nero-047</a></span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <main id="main" tabindex="-1">
      <!-- Front page -->
      <section class="front">
        <div class="wrap-rt">
          <div class="front__kicker"><span>Front Page</span><span>Filed under: Open Investigations</span></div>
          <div class="front__grid">
            <div>
              <span class="front__case rv rv-settle">Case No. 047 · Findings Published</span>
              <h2 class="front__title rv rv-settle" :style="delay(60)">Delhi engineer builds a multi-tenant CRM alone, <em>from database to Android app.</em></h2>
              <p class="front__lead rv rv-settle" :style="delay(140)">Rishi Gurung, Software Developer at Prudence Technology, is the sole developer of NavCRM, a multi-tenant CRM in internal production use: NestJS API, Next.js web app and React Native Android app, with tests on all three. On the same desk: NAVFarm, a multi-tenant farm ERP co-developed in a team of two.</p>
              <p class="front__by rv rv-settle" :style="delay(200)">By <b>The Investigation Desk</b>  ·  Reporting from Delhi, between NAVFarm and NavCRM</p>
              <div class="front__actions rv rv-settle" :style="delay(260)">
                <a class="btn btn--lg" href="#work">Read the work →</a>
                <a class="btn btn--lg btn--ghost" href="#contact">Get in touch</a>
              </div>
              <div class="facts rv rv-settle" :style="delay(320)">
                <div v-for="fact in facts" :key="fact[0]" class="facts__cell">
                  <div class="facts__big">{{ fact[0] }}</div>
                  <div class="facts__small">{{ fact[1] }}</div>
                </div>
              </div>
            </div>
            <div class="front__aside">
              <figure class="lead-photo">
                <div class="portrait rv rv-develop" :style="delay(180)">
                  <img src="/images/rishi-gurung-lead.webp" alt="Rishi Gurung from the waist up against a white pilaster, in glasses and a short-sleeved striped shirt, hands clasped in front" width="720" height="900" decoding="async" fetchpriority="high">
                </div>
                <p class="lead-photo__credit rv rv-settle" :style="delay(220)">Photograph courtesy of the subject</p>
                <figcaption class="lead-photo__cap rv rv-settle" :style="delay(240)"><b>Rishi Gurung</b>, software engineer, New Delhi.</figcaption>
              </figure>
              <div class="front__copy dropcap rv rv-settle" :style="delay(300)">
                <p>Rishi designs the data model and API of a multi-tenant platform, builds the web and mobile screens on top of it, and ships it to the server.</p>
                <p>The working method: trace a problem through every layer, then make the smallest change that fixes it. The record runs from a contract job and an internship to Prudence Technology, where the subject built NavCRM alone and now co-develops NAVFarm.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <hr class="rule-4">

      <!-- Selected works -->
      <section id="work" class="sec">
        <div class="wrap-rt">
          <RtSectionHead kicker="The Evidence" title="Selected Works" :meta="`Exhibits ${lead.letter} – ${exhibitGrid.at(-1)?.letter} · Entered 2023 – Now`" />

          <article :id="`exhibit-${lead.slug}`" class="ex ex--lead">
            <div class="ex__media rv rv-develop">
              <div class="frame" :style="printTransition(lead.slug)">
                <span class="frame__tape" aria-hidden="true" />
                <div class="frame__screen frame__screen--lead">
                  <img v-if="lead.image" :src="lead.image.src" :alt="lead.image.alt" loading="lazy" decoding="async">
                  <RtRedacted v-else-if="lead.redacted" :reason="lead.redacted.reason" :line="lead.redacted.line" />
                  <span class="frame__dots" aria-hidden="true" />
                  <span class="frame__stamp" aria-hidden="true">Confirmed</span>
                </div>
                <div class="frame__cap">
                  <span class="frame__label">Exhibit {{ lead.letter }}<svg viewBox="0 0 120 44" preserveAspectRatio="none" aria-hidden="true"><path class="rv-sketch" pathLength="1" d="M10 24 C 8 10, 44 4, 76 7 C 104 10, 116 18, 112 28 C 108 38, 70 42, 40 39 C 16 37, 8 30, 12 20" /></svg></span>
                  <span class="frame__src">recovered from {{ lead.source }}</span>
                </div>
              </div>
            </div>
            <div class="ex__copy rv rv-settle" :style="delay(80)">
              <span class="ex__letter">Exhibit {{ lead.letter }}</span>
              <span class="ex__client">{{ lead.client }}</span>
              <h3 class="ex__title ex__title--lead">{{ lead.title }}</h3>
              <p class="ex__body ex__body--lead">{{ lead.summary }}</p>
              <div class="tags"><span v-for="tag in lead.tags" :key="tag">{{ tag }}</span></div>
              <div class="ex__foot">
                <span class="ex__year">{{ lead.year }}</span>
                <NuxtLink class="ex__open" :to="`/case-files/${lead.slug}`">Open case file <span>→</span></NuxtLink>
              </div>
            </div>
          </article>

          <div class="ex-grid">
            <article v-for="(item, i) in exhibitGrid" :id="`exhibit-${item.slug}`" :key="item.slug" class="ex ex--card rv rv-settle" :style="delay((i % 2) * 60)">
              <span class="ex__letter">Exhibit {{ item.letter }}</span>
              <span class="ex__client">{{ item.client }}</span>
              <h3 class="ex__title">{{ item.title }}</h3>
              <div class="ex__frame-wrap">
                <div class="frame" :style="printTransition(item.slug)">
                  <span class="frame__tape" aria-hidden="true" />
                  <div class="frame__screen">
                    <img v-if="item.image" :src="item.image.src" :alt="item.image.alt" loading="lazy" decoding="async">
                    <RtRedacted v-else-if="item.redacted" :reason="item.redacted.reason" :line="item.redacted.line" />
                    <span class="frame__dots" aria-hidden="true" />
                    <span class="frame__stamp" aria-hidden="true">Confirmed</span>
                  </div>
                  <div class="frame__cap">
                    <span class="frame__label">Exhibit {{ item.letter }}<svg viewBox="0 0 120 44" preserveAspectRatio="none" aria-hidden="true"><path class="rv-sketch" pathLength="1" d="M10 24 C 8 10, 44 4, 76 7 C 104 10, 116 18, 112 28 C 108 38, 70 42, 40 39 C 16 37, 8 30, 12 20" /></svg></span>
                    <span class="frame__src">recovered from {{ item.source }}</span>
                  </div>
                </div>
              </div>
              <p class="ex__body">{{ item.summary }}</p>
              <div class="tags"><span v-for="tag in item.tags" :key="tag">{{ tag }}</span></div>
              <div class="ex__foot">
                <span class="ex__year">{{ item.year }}</span>
                <NuxtLink class="ex__open" :to="`/case-files/${item.slug}`">Open case file <span>→</span></NuxtLink>
              </div>
            </article>
          </div>

          <div class="also rv rv-settle">
            <span class="also__label">Also on file</span>
            <ul class="also__list">
              <li v-for="item in alsoOnFile" :key="item.slug">
                <NuxtLink class="link-pencil" :to="`/case-files/${item.slug}`">Exhibit {{ item.letter }} · {{ item.title }}</NuxtLink>
                <span class="also__year">{{ item.year }}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Lab report -->
      <section id="stack" class="sec sec--stack">
        <div class="wrap-rt">
          <RtSectionHead kicker="Forensics" title="The Lab Report" meta="Substances detected on the subject, as of this edition" />
          <div class="lab">
            <div class="lab__head"><span>Substance</span><span>Code</span><span>Detected</span><span>Finding</span></div>
            <div v-for="(row, i) in stack" :key="row[0]" class="lab__row rv rv-settle" :style="delay(i * 40)">
              <span class="lab__name"><span class="lab__substance">{{ row[0] }}</span><span class="lab__code-m">{{ row[1] }}</span></span>
              <span class="lab__code">{{ row[1] }}</span>
              <span class="lab__detected">{{ row[2] }}</span>
              <span class="lab__finding">
                <span
                  class="badge rv-stampchild"
                  :class="row[3] === 'Primary tool' ? 'badge--primary' : row[3] === 'Learning' ? 'badge--learning' : (i % 2 ? 'badge--l' : 'badge--r')"
                >{{ row[3] }}</span>
              </span>
            </div>
          </div>
          <p class="lab__note">Findings record how often each tool appears in the work on file. Learning means study in progress, not production use.</p>
        </div>
      </section>

      <!-- Career -->
      <section id="career" class="sec">
        <div class="wrap-rt">
          <RtSectionHead kicker="Known Whereabouts" title="The Career Ledger" meta="Movements on record since 2022" />
          <div class="career">
            <div class="ledger">
              <div v-for="(row, i) in career" :key="row[0]" class="ledger__row rv rv-settle" :style="delay(i * 120)">
                <div class="ledger__date"><span class="rv-stampchild">{{ row[0] }}</span></div>
                <div class="ledger__role">{{ row[1] }}<b>{{ row[2] }}</b></div>
                <div class="ledger__body">{{ row[3] }}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Contact -->
      <section id="contact" class="sec sec--contact">
        <div class="wrap-rt">
          <RtSectionHead kicker="Contact" title="Letters & Commissions" :meta="`The desk is open · ${editionYear}`" />
          <div class="letters rv rv-settle">
            <div class="letters__form">
              <h3>Put it in writing</h3>
              <p class="letters__intro">Have a role or a project? Fill this in and it opens as an email, ready to send. Rishi will reply.</p>
              <form :action="`mailto:${email}`" method="post" enctype="text/plain" @submit.prevent="sendLetter">
                <div class="letters__pair">
                  <div class="field"><label for="contact-name">Your name</label><input id="contact-name" name="name" autocomplete="name" placeholder="Jane Doe" required></div>
                  <div class="field"><label for="contact-email">Email</label><input id="contact-email" name="email" type="email" autocomplete="email" placeholder="jane@company.com" required></div>
                </div>
                <div class="field"><label for="contact-subject">Subject</label><input id="contact-subject" name="subject" placeholder="A role or a contract"></div>
                <div class="field"><label for="contact-message">The story</label><textarea id="contact-message" name="message" placeholder="Tell Rishi what you're building." required /></div>
                <div class="letters__actions">
                  <span>Replies come from Delhi · IST</span>
                  <button type="submit" class="btn btn--lg">Write the email</button>
                </div>
                <p class="letters__status" role="status">
                  <template v-if="letterOpened">The letter should now be open in your mail app, ready to send. If nothing opened, write to {{ email }}.</template>
                </p>
              </form>
            </div>
            <div class="letters__desk">
              <div v-for="(item, i) in desk" :key="item.label" class="desk__item" :class="{ 'desk__item--first': i === 0 }">
                <p class="desk__label">{{ item.label }}</p>
                <p class="desk__value"><a v-if="item.href" class="link-pencil" :href="item.href">{{ item.value }}</a><template v-else>{{ item.value }}</template></p>
                <button v-if="item.href" type="button" class="desk__copy" @click="copyEmail"><span aria-live="polite">{{ copied ? 'Copied' : 'Copy address' }}</span></button>
                <p class="desk__note">{{ item.note }}</p>
              </div>
              <div class="desk__socials">
                <a class="icon-btn" :href="github" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path :d="icons.github" /></svg></a>
                <a class="icon-btn" :href="linkedin" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path :d="icons.linkedin" /></svg></a>
                <a class="icon-btn" :href="`mailto:${email}`" aria-label="Email"><svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path :d="icons.mail" /></svg></a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>

    <!-- Footer -->
    <footer class="foot">
      <div class="wrap-rt">
        <div class="foot__name">Rishi Gurung</div>
        <div class="foot__grid">
          <div><p class="foot__about">A software engineer in Delhi, India. Builds and runs NavCRM and NAVFarm, two multi-tenant platforms at Prudence Technology. This broadsheet is set in Caslon and Franklin.</p></div>
          <div>
            <h4>Sections</h4>
            <a class="link-pencil-bright" href="#work">Selected Works</a>
            <a class="link-pencil-bright" href="#stack">The Stack</a>
            <a class="link-pencil-bright" href="#career">Career</a>
            <a class="link-pencil-bright" href="#contact">Contact</a>
          </div>
          <div>
            <h4>The Desk</h4>
            <p>Delhi, India</p>
            <p>IST · UTC+5:30</p>
            <a class="link-pencil-bright" :href="`mailto:${email}`">{{ email }}</a>
          </div>
          <div>
            <h4>Wire Services</h4>
            <a class="link-pencil-bright" :href="github" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a class="link-pencil-bright" :href="linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a class="link-pencil-bright" :href="x" target="_blank" rel="noopener noreferrer">X</a>
          </div>
        </div>
        <div class="foot__stamp"><span aria-hidden="true">Case Closed</span></div>
        <div class="foot__bottom">
          <span>© {{ editionYear }} The Rishi Gurung Times · All rights reserved · Printed in Delhi</span>
          <div class="foot__icons">
            <a :href="github" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path :d="icons.github" /></svg></a>
            <a :href="linkedin" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path :d="icons.linkedin" /></svg></a>
            <button class="foot__print" type="button" title="Reopen the case" aria-label="Reopen the case: replay the intro" @click="replayIntro"><svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z" opacity="0.2" /><path :d="icons.fingerprint" /></svg></button>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* Homepage sections. Shared broadsheet tokens and parts live in assets/css/broadsheet.css. */
.page > .navbar { position: sticky; z-index: 40; }
/* Masthead */
.mh { padding-top: 18px; background: var(--rt-paper); }
.mh__strap, .mh__date { font: 600 11px/1.5 var(--rt-gothic); letter-spacing: 0.14em; text-transform: uppercase; color: var(--rt-ink-soft); }
.mh__strap { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding-bottom: 9px; }
.mh__strap > div { flex: 1; }
.mh__c { text-align: center; }
.mh__r { text-align: right; }
.mh__title {
  border-top: 2px solid var(--rt-ink); padding: 6px 0 4px; text-align: center;
  font: 400 clamp(40px, 8.5vw, 104px)/0.92 var(--rt-display); letter-spacing: -0.01em;
}
.mh__title small {
  display: block; margin-top: 14px; text-wrap: balance;
  font: 600 clamp(8px, 1.7vw, 14px)/0.92 var(--rt-gothic); letter-spacing: 0.2em; text-transform: uppercase; color: var(--rt-ink-soft);
}
@media (min-width: 640px) { .mh__title small { letter-spacing: 0.42em; } }
.mh__date {
  margin-top: 4px; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 4px 22px;
  border-block: 2px solid var(--rt-ink); padding-block: 7px;
}
.mh__date span { white-space: nowrap; }
.dateline { position: relative; }
.dateline__ghost { color: transparent; }
.dateline__ink { position: absolute; inset: 0; }
.mh__date i { width: 3px; height: 3px; border-radius: 50%; background: var(--rt-ink-soft); }

/* Sticky nav */
.navbar { top: 0; border-bottom: 2px solid var(--rt-ink); background: var(--rt-paper); }
.navbar__nav { display: flex; min-height: 50px; align-items: center; justify-content: space-between; gap: 18px; padding-block: 9px; }
.navbar__brand { white-space: nowrap; font: 400 22px/1.5 var(--rt-display); letter-spacing: -0.01em; }
.navbar__desk { display: none; align-items: center; gap: 26px; }
.navbar__link {
  border-bottom: 2px solid transparent; padding-bottom: 2px;
  font: 600 12px/1.5 var(--rt-gothic); letter-spacing: 0.12em; text-transform: uppercase; transition: border-color 0.15s;
}
.navbar__link:hover, .navbar__link.is-active { border-color: var(--rt-ink); }
.navbar__mob { display: flex; align-items: center; gap: 12px; }
.navbar__hire { display: none; }
@media (min-width: 460px) { .navbar__hire { display: inline-flex; } }
@media (min-width: 940px) {
  .navbar__desk { display: flex; }
  .navbar__mob, .menu { display: none; }
}
.burger {
  display: flex; flex: none; flex-direction: column; align-items: center; justify-content: center; gap: 5px;
  width: 42px; height: 42px; padding: 0; border: 2px solid var(--rt-ink); background: transparent; cursor: pointer;
}
.burger span { width: 20px; height: 2px; background: var(--rt-ink); transition: transform 0.2s, opacity 0.15s; }
.burger.is-open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.burger.is-open span:nth-child(2) { opacity: 0; }
.burger.is-open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
.menu { max-height: 0; overflow: hidden; opacity: 0; pointer-events: none; transition: all 0.2s; }
.menu.is-open { max-height: 520px; opacity: 1; pointer-events: auto; }
.menu__inner { border-top: 2px solid var(--rt-ink); padding: 6px 0 16px; }
.menu__link {
  display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--rt-ink-25);
  padding: 15px 2px; font: 400 30px/1.5 var(--rt-display); letter-spacing: -0.01em;
}
.menu__link svg { width: 18px; height: 18px; color: var(--rt-ink-soft); }
.menu__cta { margin-top: 18px; }
.menu__meta {
  margin-top: 16px; display: flex; flex-wrap: wrap; gap: 8px 18px;
  font: 600 11px/1.5 var(--rt-gothic); letter-spacing: 0.1em; text-transform: uppercase; color: var(--rt-ink-soft);
}
.menu__meta span { display: inline-flex; align-items: center; gap: 7px; }
.menu__meta svg { width: 14px; height: 14px; }

/* Front page */
.front { padding: 30px 0 8px; }
.front__kicker {
  margin-bottom: 18px; display: flex; align-items: center; justify-content: space-between; gap: 16px;
  border-bottom: 1px solid var(--rt-ink-25); padding-bottom: 9px;
  font: 700 11px/1.5 var(--rt-gothic); letter-spacing: 0.16em; text-transform: uppercase; color: var(--rt-ink-soft);
}
.front__grid { display: grid; grid-template-columns: 1fr; align-items: start; gap: 40px; }
@media (min-width: 940px) { .front__grid { grid-template-columns: 1.55fr 1fr; } }
.front__case { display: block; font: 700 12px/1.5 var(--rt-gothic); letter-spacing: 0.18em; text-transform: uppercase; }
.front__title { margin-top: 4px; font: 400 clamp(40px, 6.6vw, 86px)/1 var(--rt-display); letter-spacing: -0.02em; }
.front__title em { font-style: italic; }
.front__lead {
  margin-top: 20px; max-width: 30ch; border-left: 4px solid var(--rt-ink); padding-left: 18px;
  font: italic 400 clamp(18px, 2vw, 23px)/1.45 var(--rt-text); color: var(--rt-ink-soft);
}
.front__by { margin-top: 20px; font: 600 12px/1.5 var(--rt-gothic); letter-spacing: 0.06em; text-transform: uppercase; color: var(--rt-ink-soft); white-space: pre-wrap; }
.front__by b { color: var(--rt-ink); }
.front__actions { margin-top: 22px; display: flex; flex-wrap: wrap; gap: 12px; }
.facts { margin-top: 30px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); border-block: 2px solid var(--rt-ink); }
.facts__cell { padding: 16px 18px; }
.facts__cell:nth-child(odd) { border-right: 1px solid var(--rt-ink-25); }
.facts__cell:nth-child(-n + 2) { border-bottom: 1px solid var(--rt-ink-25); }
@media (min-width: 600px) {
  .facts { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .facts__cell { border-bottom: 0 !important; border-right: 1px solid var(--rt-ink-25); }
  .facts__cell:last-child { border-right: 0; }
}
.facts__big { white-space: nowrap; font: 400 clamp(22px, 2.3vw, 32px)/1 var(--rt-display); }
.facts__small { margin-top: 7px; font: 600 11px/1.5 var(--rt-gothic); letter-spacing: 0.12em; text-transform: uppercase; color: var(--rt-ink-soft); }
.front__aside { border-top: 2px solid var(--rt-ink); padding-top: 22px; }
@media (min-width: 940px) {
  .front__aside { border-top: 0; border-left: 1px solid var(--rt-ink-25); padding: 0 0 0 34px; }
}
.lead-photo { margin: 0; }
.portrait { position: relative; aspect-ratio: 4 / 5; width: 100%; overflow: hidden; border: 1px solid var(--rt-ink); outline: 1px solid var(--rt-ink-25); outline-offset: 3px; background: var(--rt-paper); }
.lead-photo__credit { margin-top: 9px; text-align: right; font: 600 9.5px/1.3 var(--rt-gothic); letter-spacing: 0.14em; text-transform: uppercase; color: var(--rt-ink-soft); }
.lead-photo__cap { margin-top: 5px; padding-bottom: 10px; border-bottom: 1px solid var(--rt-ink-25); font: italic 400 14px/1.45 var(--rt-text); color: var(--rt-ink-soft); }
.lead-photo__cap b { font-style: normal; font-weight: 700; color: var(--rt-ink); }
.portrait img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; mix-blend-mode: multiply; image-rendering: auto; }
.front__copy { margin-top: 18px; font: 400 16px/1.6 var(--rt-text); hyphens: auto; text-align: justify; }
.front__copy p { margin-bottom: 12px; }
.rule-4 { margin: 0; height: 0; border: 0; border-top: 4px solid var(--rt-ink); }

/* Sections */
.sec { padding-block: 76px; }
.sec--stack { padding-block: 56px; scroll-margin-top: 80px; }
@media (min-width: 640px) { .sec--stack { padding-block: 76px; } }
.sec--contact { border-top: 4px solid var(--rt-ink); }

/* Exhibits */
.ex { position: relative; transition: background-color 0.15s; }
.ex:hover { background: var(--rt-paper-warm); }
.ex--lead { display: flex; flex-direction: column; align-items: stretch; gap: 32px; border-bottom: 1px solid var(--rt-ink-25); padding-block: 28px; }
.ex__media { width: 100%; align-self: flex-start; }
@media (min-width: 940px) {
  .ex--lead { flex-direction: row; }
  .ex__media { width: 46%; flex: none; }
}
.ex__copy { display: flex; flex: 1; flex-direction: column; }
.ex__letter { font: 700 11px/1.5 var(--rt-gothic); letter-spacing: 0.14em; text-transform: uppercase; color: var(--rt-stamp); }
.ex__client { margin-top: 12px; font: 800 11px/1.5 var(--rt-gothic); letter-spacing: 0.14em; text-transform: uppercase; }
.ex__title { margin-top: 8px; min-height: calc(2 * 28px * 1.06); font: 400 28px/1.06 var(--rt-display); letter-spacing: -0.01em; }
.ex__title--lead { min-height: 0; font-size: clamp(30px, 3.6vw, 46px); }
.ex__body { margin: 14px 0 auto; font: 400 15px/1.55 var(--rt-text); color: var(--rt-ink-soft); hyphens: auto; text-align: justify; }
.ex__body--lead { max-width: 60ch; font-size: 17px; }
.tags { margin: 18px 0 16px; display: flex; flex-wrap: wrap; gap: 6px; }
.tags span { display: inline-flex; align-items: center; border: 1px solid var(--rt-ink); padding: 3px 10px; font: 500 11px/1.5 var(--rt-mono); }
.ex__foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; border-top: 1px solid var(--rt-ink-25); padding-top: 14px; }
.ex__year { font: 400 12px/1.5 var(--rt-mono); color: var(--rt-ink-soft); }
.ex__open {
  display: inline-flex; align-items: center; gap: 6px; border-bottom: 1.5px solid var(--rt-stamp); padding-bottom: 2px;
  font: 700 12px/1.5 var(--rt-gothic); letter-spacing: 0.08em; text-transform: uppercase; color: var(--rt-stamp);
}
.ex__open::after { content: ""; position: absolute; inset: 0; }
.ex__open span { transition: transform 0.15s; }
.ex:hover .ex__open span { transform: translateX(4px); }

.ex-grid { display: grid; grid-template-columns: minmax(0, 1fr); }
.ex--card { display: flex; flex-direction: column; border-top: 1px solid var(--rt-ink-25); padding: 26px 0; }
@media (min-width: 600px) {
  .ex-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ex--card { border-right: 1px solid var(--rt-ink-25); padding-right: 26px; }
  .ex--card:nth-child(2n) { border-right: 0; padding-inline: 26px 0; }
}
.ex__frame-wrap { margin-top: 16px; }
.also { display: flex; flex-wrap: wrap; align-items: baseline; gap: 10px 24px; border-top: 2px solid var(--rt-ink); padding-top: 16px; }
.also__label { font: 700 12px/1.5 var(--rt-gothic); letter-spacing: 0.14em; text-transform: uppercase; color: var(--rt-stamp); }
.also__list { display: flex; flex-wrap: wrap; gap: 8px 28px; margin: 0; padding: 0; list-style: none; font: 400 16px/1.5 var(--rt-text); }
.also__year { margin-left: 8px; font: 400 12px/1.5 var(--rt-mono); color: var(--rt-ink-soft); }

.frame__screen { height: 176px; }
@media (min-width: 600px) { .ex--card .frame__screen { height: auto; aspect-ratio: 16 / 9; } }
.frame__screen--lead { height: auto; aspect-ratio: 16 / 9; }
@media (min-width: 940px) { .frame__screen--lead { aspect-ratio: auto; height: 272px; } }
.frame__screen img { transition: transform 0.5s ease-out; }
.frame__dots {
  position: absolute; inset: 0; pointer-events: none; opacity: 0; mix-blend-mode: multiply; transition: opacity 0.3s;
  background: radial-gradient(rgba(166, 56, 44, 0.5) 0.7px, transparent 0.8px) 0 0 / 4px 4px;
}
.frame__stamp {
  position: absolute; top: 10px; right: 10px; pointer-events: none; opacity: 0;
  transform: rotate(8deg) scale(1.5); transition: all 0.2s ease-out; filter: url(#fm-rough);
  border: 3px solid var(--rt-stamp); background: rgba(251, 250, 245, 0.85); padding: 4px 10px;
  font: 900 11px/1.5 var(--rt-gothic); letter-spacing: 0.18em; text-transform: uppercase; color: var(--rt-stamp);
}
.ex:hover .frame__screen img, .ex:focus-within .frame__screen img { transform: scale(1.03); }
.ex:hover .frame__dots, .ex:focus-within .frame__dots { opacity: 0.6; }
.ex:hover .frame__stamp, .ex:focus-within .frame__stamp { opacity: 1; transform: rotate(-8deg) scale(1); }
.frame__label svg { position: absolute; top: -6px; left: -8px; width: calc(100% + 20px); height: calc(100% + 12px); pointer-events: none; overflow: visible; }
.frame__label path { fill: none; stroke: var(--rt-stamp); stroke-width: 2; stroke-linecap: round; opacity: 0.85; vector-effect: non-scaling-stroke; }

/* Lab report */
.lab { border: 2px solid var(--rt-ink); }
.lab__head { display: none; background: var(--rt-ink); color: var(--rt-paper); font: 700 11px/1.5 var(--rt-gothic); letter-spacing: 0.12em; text-transform: uppercase; }
.lab__head span { border-right: 1px solid rgba(244, 241, 233, 0.25); padding: 9px 16px; }
.lab__head span:last-child { border-right: 0; text-align: right; }
.lab__row { display: grid; gap: 8px; border-top: 1px solid var(--rt-ink-25); padding: 14px; font-family: var(--rt-mono); transition: background-color 0.15s; }
.lab__row:hover { background: var(--rt-paper-warm); }
.lab__name { display: flex; min-width: 0; align-items: baseline; justify-content: space-between; gap: 12px; }
.lab__substance { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: 400 19px/1.5 var(--rt-display); }
.lab__code-m { flex-shrink: 0; font: 700 10px/1.5 var(--rt-gothic); letter-spacing: 0.14em; text-transform: uppercase; color: var(--rt-ink-soft); }
.lab__code { display: none; }
.lab__detected { font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--rt-ink-soft); }
.badge {
  display: inline-block; border: 2px solid rgba(22, 20, 15, 0.6); padding: 2px 8px;
  font: 900 10px/1.5 var(--rt-gothic); letter-spacing: 0.14em; text-transform: uppercase;
}
.badge--primary { border-color: var(--rt-stamp); color: var(--rt-stamp); transform: rotate(-1.5deg); }
.badge--r { transform: rotate(1deg); }
.badge--l { transform: rotate(-1deg); }
.badge--learning { border-style: dashed; color: var(--rt-ink-soft); }
.lab__note { margin-top: 12px; font: 500 11px/1.5 var(--rt-gothic); letter-spacing: 0.04em; color: var(--rt-ink-soft); }
@media (min-width: 640px) {
  .lab__head, .lab__row { display: grid; grid-template-columns: 2.4fr 1fr 1fr 1.3fr; }
  .lab__row { border-top: 1px solid var(--rt-ink-25); align-items: center; gap: 0; padding: 0; }
  .lab__name { border-right: 1px solid var(--rt-ink-25); padding: 11px 16px; }
  .lab__substance { display: block; letter-spacing: -0.01em; }
  .lab__code-m { display: none; }
  .lab__code { display: block; border-right: 1px solid var(--rt-ink-25); padding: 11px 16px; font-size: 13px; color: var(--rt-ink-soft); }
  .lab__detected { align-self: stretch; display: flex; align-items: center; border-right: 1px solid var(--rt-ink-25); padding: 11px 16px; font-size: 13px; letter-spacing: normal; text-transform: none; color: var(--rt-ink); }
  .lab__name, .lab__code { align-self: stretch; display: flex; align-items: center; }
  .lab__finding { padding: 9px 16px; text-align: right; }
  .lab__note { text-align: right; }
}

/* Career ledger */
.ledger { border-top: 2px solid var(--rt-ink); }
.career { display: grid; gap: 34px; }
.ledger__row { display: grid; grid-template-columns: 1fr; align-items: baseline; gap: 6px; border-bottom: 1px solid var(--rt-ink-25); padding: 22px 4px; }
@media (min-width: 600px) { .ledger__row { grid-template-columns: 170px 1fr 0.9fr; gap: 24px; } }
.ledger__date { font: 400 13px/1.5 var(--rt-mono); color: var(--rt-ink-soft); }
.ledger__role { font: 400 24px/1.1 var(--rt-display); }
.ledger__role b { display: block; margin-top: 6px; font: 700 12px/1.5 var(--rt-gothic); letter-spacing: 0.12em; text-transform: uppercase; color: var(--rt-ink-soft); }
.ledger__body { font: 400 15px/1.55 var(--rt-text); color: var(--rt-ink-soft); }

/* Letters & commissions */
.letters { display: grid; grid-template-columns: minmax(0, 1fr); border: 2px solid var(--rt-ink); }
@media (min-width: 600px) { .letters { grid-template-columns: 1.15fr 0.85fr; } }
.letters__form { border-bottom: 2px solid var(--rt-ink); padding: 24px; }
@media (min-width: 600px) { .letters__form { border-bottom: 0; border-right: 2px solid var(--rt-ink); padding: 36px; } }
.letters__form h3 { margin-bottom: 6px; font: 400 32px/1.5 var(--rt-display); }
.letters__intro { margin-bottom: 24px; font: 400 15px/1.55 var(--rt-text); color: var(--rt-ink-soft); }
.letters__pair { display: grid; grid-template-columns: 1fr; column-gap: 16px; }
@media (min-width: 600px) { .letters__pair { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.field { margin-bottom: 16px; }
.field label { display: block; margin-bottom: 7px; font: 700 11px/1.5 var(--rt-gothic); letter-spacing: 0.12em; text-transform: uppercase; color: var(--rt-ink-soft); }
.field input, .field textarea {
  width: 100%; border: 2px solid var(--rt-ink); border-radius: 0; background: var(--rt-paper-bright);
  padding: 12px 14px; font: 400 16px/1.5 var(--rt-text); color: var(--rt-ink);
}
.field input::placeholder, .field textarea::placeholder { color: var(--rt-ink-faint); opacity: 1; }
.field input:focus-visible, .field textarea:focus-visible { outline: 2px solid var(--rt-stamp); outline-offset: 2px; }
.field textarea { display: block; min-height: 120px; resize: vertical; }
.letters__actions { margin-top: 22px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; }
.letters__actions span { font: 400 11px/1.5 var(--rt-gothic); letter-spacing: 0.06em; text-transform: uppercase; color: var(--rt-ink-soft); }
.letters__status { margin-top: 14px; font: 400 15px/1.5 var(--rt-text); color: var(--rt-ink-soft); }
.letters__status:empty { display: none; }
.desk__copy {
  margin-top: 8px; border: 1px solid var(--rt-ink); background: transparent; padding: 6px 12px; cursor: pointer; color: var(--rt-ink);
  font: 700 11px/1.5 var(--rt-gothic); letter-spacing: 0.1em; text-transform: uppercase; transition: background-color 0.15s, color 0.15s;
}
.desk__copy:hover { background: var(--rt-ink); color: var(--rt-paper); }
.letters__desk { display: flex; flex-direction: column; background: var(--rt-paper-warm); padding: 24px; }
@media (min-width: 600px) { .letters__desk { padding: 32px; } }
.desk__item { border-bottom: 1px solid var(--rt-ink-25); padding-block: 16px; }
.desk__item--first { padding-top: 0; }
.desk__label { margin-bottom: 5px; font: 700 11px/1.5 var(--rt-gothic); letter-spacing: 0.12em; text-transform: uppercase; color: var(--rt-ink-soft); }
.desk__value { font: 400 21px/1.2 var(--rt-display); overflow-wrap: anywhere; }
.desk__note { margin-top: 4px; font: 400 14px/1.5 var(--rt-text); color: var(--rt-ink-soft); }
.desk__socials { margin-top: auto; display: flex; gap: 10px; padding-top: 22px; }
.icon-btn { display: flex; width: 42px; height: 42px; align-items: center; justify-content: center; border: 2px solid var(--rt-ink); transition: background-color 0.15s, color 0.15s; }
.icon-btn:hover { background: var(--rt-ink); color: var(--rt-paper); }
.icon-btn svg { width: 19px; height: 19px; }

/* Footer */
.foot { border-top: 6px solid var(--rt-ink); background: var(--rt-ink); color: var(--rt-paper); padding: 56px 0 30px; }
.foot__name { border-bottom: 1px solid rgba(244, 241, 233, 0.3); padding-bottom: 22px; text-align: center; font: 400 clamp(42px, 7vw, 82px)/0.9 var(--rt-display); letter-spacing: -0.01em; }
.foot__grid { display: grid; grid-template-columns: 1fr; gap: 32px; padding-top: 30px; }
@media (min-width: 600px) { .foot__grid { grid-template-columns: 1.6fr 1fr 1fr 1fr; } }
.foot__about { max-width: 34ch; font: 400 15px/1.6 var(--rt-text); color: rgba(244, 241, 233, 0.78); }
.foot h4 { margin-bottom: 14px; font: 700 11px/1.5 var(--rt-gothic); letter-spacing: 0.14em; text-transform: uppercase; color: rgba(244, 241, 233, 0.6); }
.foot__grid a, .foot__grid div > p { display: block; width: fit-content; margin-bottom: 10px; font: 400 15px/1.5 var(--rt-text); color: var(--rt-paper); }
.foot__stamp { margin-top: 48px; display: flex; justify-content: center; }
.foot__stamp span {
  display: inline-block; transform: rotate(-6deg); filter: url(#fm-rough);
  border: 4px solid var(--rt-stamp-bright); padding: 8px 24px;
  font: 900 15px/1.5 var(--rt-gothic); letter-spacing: 0.3em; text-transform: uppercase; color: var(--rt-stamp-bright);
}
.foot__bottom {
  margin-top: 32px; display: flex; flex-direction: column; align-items: center; gap: 16px;
  border-top: 1px solid rgba(244, 241, 233, 0.3); padding-top: 20px;
  font: 500 11px/1.5 var(--rt-gothic); letter-spacing: 0.1em; text-transform: uppercase; color: rgba(244, 241, 233, 0.7);
}
@media (min-width: 600px) { .foot__bottom { flex-direction: row; justify-content: space-between; } }
.foot__icons { display: flex; gap: 10px; }
.foot__icons a, .foot__icons button { display: flex; cursor: pointer; background: transparent; padding: 0; width: 40px; height: 40px; align-items: center; justify-content: center; border: 1px solid rgba(244, 241, 233, 0.45); color: var(--rt-paper); transition: background-color 0.15s, color 0.15s, border-color 0.15s; }
.foot__icons a:hover { background: var(--rt-paper); color: var(--rt-ink); }
.foot__icons .foot__print:hover { background: transparent; border-color: var(--rt-stamp-bright); color: var(--rt-stamp-bright); }
.foot__icons svg { width: 19px; height: 19px; }
.foot__icons .foot__print svg { width: 22px; height: 22px; }

</style>
