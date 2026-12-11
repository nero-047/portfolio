<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.statusCode === 404)
useSeoMeta({
  title: is404.value ? 'Missing Person — 404 | Rishi Gurung' : 'Stop the Presses | Rishi Gurung',
  description: is404.value ? 'The page you’re after has vanished without a trace.' : 'Something went wrong at the print works.',
  robots: 'noindex'
})
</script>

<template>
  <NuxtLayout>
    <main id="main" class="notice-page" tabindex="-1">
      <div class="wrap-rt">
        <div class="notice">
          <p class="notice__kicker">The Rishi Gurung Times · Public Notice</p>
          <h1 class="notice__title">{{ is404 ? 'Missing Person' : 'Stop the Presses' }}</h1>
          <div class="notice__code">{{ error.statusCode || 500 }}</div>
          <div class="notice__photo">
            <div class="notice__frame">
              <img class="notice__img" src="/images/rishi-gurung.webp" alt="Rishi Gurung" width="720" height="720" decoding="async">
            </div>
            <span class="notice__stamp" aria-hidden="true">Last seen: the front page</span>
          </div>
          <p class="notice__body">
            {{ is404
              ? 'The page you’re after has vanished without a trace — no witnesses, no forwarding address. The subject, however, remains at large and fully employable.'
              : 'Something jammed at the print works. The edition will be back on the stands shortly — try the front page in the meantime.' }}
          </p>
          <a class="notice__cta" href="/" @click.prevent="clearError({ redirect: '/' })">Return to the case →</a>
        </div>
      </div>
    </main>
  </NuxtLayout>
</template>

<style scoped>
.notice-page { display: flex; min-height: 100vh; align-items: center; justify-content: center; padding-block: 56px; }
.notice { max-width: 640px; margin-inline: auto; border: 4px solid var(--rt-ink); background: var(--rt-paper-bright); padding: 36px 24px; text-align: center; }
@media (min-width: 640px) { .notice { padding-inline: 48px; } }
.notice__kicker { font: 900 11px/1.5 var(--rt-gothic); letter-spacing: 0.3em; text-transform: uppercase; color: var(--rt-ink-soft); }
.notice__title {
  margin-top: 12px; border-block: 4px solid var(--rt-ink); padding-block: 8px;
  font: 900 clamp(26px, 5.6vw, 52px)/1 var(--rt-gothic); letter-spacing: 0.1em; text-transform: uppercase;
}
.notice__code { font: 400 clamp(96px, 22vw, 180px)/1 var(--rt-display); letter-spacing: -0.02em; }
.notice__photo { position: relative; width: 200px; margin: 8px auto 0; }
.notice__frame { position: relative; aspect-ratio: 1; overflow: hidden; border: 2px solid var(--rt-ink); background: var(--rt-paper); }
.notice__img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; mix-blend-mode: multiply; }
.notice__stamp {
  position: absolute; top: 50%; right: -32px; transform: translateY(-50%) rotate(-12deg); filter: url(#fm-rough);
  border: 3px solid var(--rt-stamp); background: rgba(251, 250, 245, 0.85); padding: 4px 10px;
  font: 900 11px/1.5 var(--rt-gothic); letter-spacing: 0.16em; text-transform: uppercase; color: var(--rt-stamp);
}
.notice__body { max-width: 42ch; margin: 24px auto 0; font: italic 400 16px/1.55 var(--rt-text); color: var(--rt-ink-soft); }
.notice__cta {
  display: inline-block; margin-top: 28px; border: 2px solid var(--rt-ink); background: var(--rt-ink); padding: 12px 24px;
  font: 700 12px/1.5 var(--rt-gothic); letter-spacing: 0.14em; text-transform: uppercase; color: var(--rt-paper);
  transition: background-color 0.15s, color 0.15s;
}
.notice__cta:hover { background: var(--rt-paper); color: var(--rt-ink); }
</style>
