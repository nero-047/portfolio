<script setup lang="ts">
// The broadsheet is set in Libre Caslon (display + text), Libre Franklin and JetBrains Mono.
useHead({
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Libre+Caslon+Display&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&family=Libre+Franklin:wght@500;600;700;800;900&display=swap' }
  ]
})

const root = ref<HTMLElement>()
const lens = ref<HTMLElement>()

// Reveal-on-scroll. The head script arms it with html.js-motion; without JS or with
// reduced motion every .rv is simply visible. Nothing starts until the intro is done.
let observer: IntersectionObserver | undefined
let introReady = false
const backNavigation = () => {
  try { return document.documentElement.matches(':active-view-transition-type(nav-back)') } catch { return false }
}
function observeReveals() {
  if (!observer || !root.value || !introReady) return
  const pending = root.value.querySelectorAll('.rv:not(.is-revealed)')
  // Coming back to a page shows it as it was left, so the morphing print is not hidden mid-flight.
  if (backNavigation()) return pending.forEach(el => el.classList.add('is-revealed'))
  pending.forEach(el => observer!.observe(el))
}

// The lens follows the pointer and shows only over something clickable.
let overTarget = false
function onPointerMove(e: PointerEvent) {
  const el = lens.value
  if (!el) return
  el.style.transform = `translate(${e.clientX + 12}px, ${e.clientY + 14}px)`
  const over = e.target instanceof Element && e.target.closest('a, button, [data-lens]') !== null
  if (over !== overTarget) {
    overTarget = over
    el.style.opacity = over ? '1' : '0'
  }
}

let stopWaiting = () => {}
onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  stopWaiting = whenIntroDone(() => {
    introReady = true
    if (!reduced && !window.matchMedia('(hover: none)').matches) window.addEventListener('pointermove', onPointerMove, { passive: true })
    observeReveals()
  })
  if (reduced || !('IntersectionObserver' in window)) return
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('is-revealed')
      observer?.unobserve(entry.target)
    }
  }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' })
  observeReveals()
})
// After client-side navigation the new page only exists once Nuxt finishes rendering it.
const stopPageHook = useNuxtApp().hook('page:finish', () => nextTick(observeReveals))
onBeforeUnmount(() => {
  stopWaiting()
  stopPageHook()
  observer?.disconnect()
  window.removeEventListener('pointermove', onPointerMove)
})
</script>

<template>
  <div id="top" ref="root" class="rt">
    <a class="skip-link" href="#main">Skip to content</a>
    <svg aria-hidden="true" width="0" height="0" style="position: absolute">
      <filter id="fm-rough" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="turbulence" baseFrequency="0.035 0.06" numOctaves="2" seed="7" result="t" />
        <feDisplacementMap in="SourceGraphic" in2="t" scale="7" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
    <slot />
    <div ref="lens" class="lens" aria-hidden="true">
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <circle cx="10.5" cy="10.5" r="7" stroke="#16140f" stroke-width="2.5" fill="rgba(251,250,245,0.55)" />
        <line x1="15.8" y1="15.8" x2="23" y2="23" stroke="#16140f" stroke-width="3" stroke-linecap="round" />
        <circle cx="8.4" cy="8.2" r="2.1" fill="rgba(251,250,245,0.85)" />
      </svg>
    </div>
  </div>
</template>
