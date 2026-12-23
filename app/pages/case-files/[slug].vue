<script setup lang="ts">
import { breadcrumbLd, caseFileLd } from '~/composables/usePageSeo'
import { exhibitBySlug } from '~/config/exhibits'

// Opening a case file slides forward (see the view-transition rules in broadsheet.css).
definePageMeta({ viewTransition: { enabled: true, toTypes: ['nav-forward'] } })

const route = useRoute()
const exhibit = exhibitBySlug(String(route.params.slug))
if (!exhibit) throw createError({ statusCode: 404, statusMessage: 'Case file not found', fatal: true })

const file = exhibit.file
const related = file.related.map(slug => exhibitBySlug(slug)).filter(e => e !== undefined)
const back = `/#exhibit-${exhibit.slug}`
const delay = (ms: number) => (ms ? { '--rv-delay': `${ms}ms` } : undefined)

usePageSeo({
  title: `${file.seoTitle} | Rishi Gurung`,
  description: file.seoDescription,
  path: `/case-files/${exhibit.slug}`,
  type: 'article',
  suffix: false,
  jsonLd: [caseFileLd({ headline: file.headline, description: file.seoDescription, path: `/case-files/${exhibit.slug}`, image: exhibit.image?.src }), breadcrumbLd([{ name: 'Home', path: '/' }, { name: exhibit.title, path: `/case-files/${exhibit.slug}` }])]
})
</script>

<template>
  <main id="main" tabindex="-1">
    <header class="cf-head">
      <div class="wrap-rt">
        <div class="cf-strap">
          <NuxtLink class="link-pencil cf-strap__back" :to="back">← Back to the case</NuxtLink>
          <span>The Rishi Gurung Times · Case Files</span>
          <span>Filed from Delhi</span>
        </div>
        <div class="cf-intro">
          <span class="cf-kicker rv rv-settle">{{ file.kicker }}</span>
          <h1 class="cf-title rv rv-settle" :style="delay(60)">{{ file.headline }}</h1>
          <p class="cf-lead rv rv-settle" :style="delay(140)">{{ file.lead }}</p>
          <p class="cf-by rv rv-settle" :style="delay(200)">By <b>The Investigation Desk</b>  ·  {{ file.filed }}</p>
        </div>
        <figure class="cf-figure">
          <div class="frame" :style="{ viewTransitionName: `exhibit-${exhibit.slug}`, viewTransitionClass: 'morph' }">
            <span class="frame__tape" aria-hidden="true" />
            <div class="frame__screen cf-figure__screen">
              <img v-if="exhibit.image" :src="exhibit.image.src" :alt="exhibit.image.alt" decoding="async" fetchpriority="high">
              <RtRedacted v-else-if="exhibit.redacted" :reason="exhibit.redacted.reason" :line="exhibit.redacted.line" />
            </div>
            <figcaption class="frame__cap cf-figure__cap">
              <span class="frame__label">Exhibit {{ exhibit.letter }}</span>
              <span class="frame__src">{{ file.caption }}</span>
            </figcaption>
          </div>
        </figure>
      </div>
    </header>

    <section class="cf-body">
      <div class="wrap-rt">
        <div class="cf-grid">
          <article class="cf-story dropcap rv rv-settle">
            <template v-for="(block, i) in file.body" :key="i">
              <blockquote v-if="'quote' in block" class="cf-quote">{{ block.quote }}</blockquote>
              <p v-else>{{ block.p }}</p>
            </template>
          </article>

          <aside class="cf-specs rv rv-settle" :style="delay(120)" aria-label="How it was built">
            <div class="cf-specs__head">How it was built</div>
            <div v-for="spec in file.specs" :key="spec[0]" class="cf-specs__row">
              <span class="cf-specs__key">{{ spec[0] }}</span>
              <span class="cf-specs__value">{{ spec[1] }}</span>
            </div>
            <div class="cf-related">
              <p class="cf-related__label">Related exhibits</p>
              <NuxtLink v-for="item in related" :key="item.slug" class="link-pencil cf-related__link" :to="`/case-files/${item.slug}`">Exhibit {{ item.letter }} · {{ item.title }}</NuxtLink>
            </div>
          </aside>
        </div>

        <div class="cf-actions">
          <NuxtLink class="cf-btn" :to="back">← Back to the case</NuxtLink>
          <a v-if="file.visit" class="cf-btn cf-btn--solid" :href="file.visit.href" target="_blank" rel="noopener noreferrer">{{ file.visit.label }}</a>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.cf-head { padding-top: 18px; }
.cf-strap {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
  border-bottom: 2px solid var(--rt-ink); padding-bottom: 9px;
  font: 600 11px/1.5 var(--rt-gothic); letter-spacing: 0.14em; text-transform: uppercase; color: var(--rt-ink-soft);
}
.cf-strap__back { font-weight: 700; color: var(--rt-ink); }
.cf-intro { padding-top: 32px; }
.cf-kicker { display: block; font: 700 12px/1.5 var(--rt-gothic); letter-spacing: 0.18em; text-transform: uppercase; color: var(--rt-stamp); }
.cf-title { margin-top: 8px; max-width: 18ch; font: 400 clamp(36px, 6vw, 74px)/1.02 var(--rt-display); letter-spacing: -0.02em; }
.cf-lead {
  margin-top: 16px; max-width: 52ch; border-left: 4px solid var(--rt-ink); padding-left: 18px;
  font: italic 400 clamp(17px, 1.8vw, 21px)/1.5 var(--rt-text); color: var(--rt-ink-soft);
}
.cf-by { margin-top: 16px; white-space: pre-wrap; font: 600 12px/1.5 var(--rt-gothic); letter-spacing: 0.06em; text-transform: uppercase; color: var(--rt-ink-soft); }
.cf-by b { color: var(--rt-ink); }
.cf-figure { margin-top: 28px; }
.cf-figure__screen { aspect-ratio: 2 / 1; width: 100%; }
.cf-figure__cap { font-size: 12px; align-items: flex-start; }
.cf-figure__cap .frame__src { white-space: normal; overflow: visible; text-overflow: clip; text-align: right; }

.cf-body { padding-block: 48px; }
.cf-grid { display: grid; grid-template-columns: minmax(0, 1fr); align-items: start; gap: 40px; }
@media (min-width: 940px) { .cf-grid { grid-template-columns: 1.6fr 1fr; } }
.cf-story { font: 400 16.5px/1.65 var(--rt-text); hyphens: auto; text-align: justify; }
.cf-story p { margin-bottom: 16px; }
.cf-story p:last-child { margin-bottom: 0; }
@media (min-width: 600px) {
  .cf-story { columns: 2; column-gap: 36px; column-rule: 1px solid var(--rt-ink-25); }
}
.cf-quote {
  margin: 24px 0; column-span: all; border-block: 2px solid var(--rt-ink); padding-block: 16px;
  text-align: center; font: italic 400 24px/1.25 var(--rt-display);
}

.cf-specs { border: 2px solid var(--rt-ink); }
.cf-specs__head { background: var(--rt-ink); padding: 9px 16px; font: 700 11px/1.5 var(--rt-gothic); letter-spacing: 0.12em; text-transform: uppercase; color: var(--rt-paper); }
.cf-specs__row { display: grid; grid-template-columns: 1fr 1.4fr; gap: 12px; border-top: 1px solid var(--rt-ink-25); padding: 12px 16px; }
.cf-specs__head + .cf-specs__row { border-top: 0; }
.cf-specs__key { font: 700 11px/1.5 var(--rt-gothic); letter-spacing: 0.1em; text-transform: uppercase; color: var(--rt-ink-soft); }
.cf-specs__value { font: 400 13px/1.5 var(--rt-mono); }
.cf-related { border-top: 1px solid var(--rt-ink-25); background: var(--rt-paper-warm); padding: 16px; }
.cf-related__label { margin-bottom: 12px; font: 700 11px/1.5 var(--rt-gothic); letter-spacing: 0.12em; text-transform: uppercase; color: var(--rt-ink-soft); }
.cf-related__link { display: block; width: fit-content; margin-bottom: 8px; font: 400 15px/1.5 var(--rt-text); }
.cf-related__link:last-child { margin-bottom: 0; }

.cf-actions { margin-top: 48px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; border-top: 4px solid var(--rt-ink); padding-top: 20px; }
.cf-btn {
  display: inline-block; border: 2px solid var(--rt-ink); padding: 12px 20px;
  font: 700 12px/1.5 var(--rt-gothic); letter-spacing: 0.14em; text-transform: uppercase;
  transition: background-color 0.15s, color 0.15s;
}
.cf-btn:hover { background: var(--rt-ink); color: var(--rt-paper); }
.cf-btn--solid { background: var(--rt-ink); color: var(--rt-paper); }
.cf-btn--solid:hover { background: var(--rt-paper); color: var(--rt-ink); }
</style>
