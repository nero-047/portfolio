import type { RouterConfig } from 'nuxt/schema'
import { START_LOCATION } from 'vue-router'

// Clear the sticky nav bar when landing on an anchor (html scroll-padding-top).
const anchorOffset = () => Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0

/**
 * Same-page anchors (nav links) glide; a page change lands instantly — at the top,
 * or on the exhibit a case file was opened from — as on the reference site. The
 * smooth CSS scroll-behavior would otherwise animate every page change too.
 */
export default <RouterConfig>{
  scrollBehavior(to, from, savedPosition) {
    if (from !== START_LOCATION && to.path === from.path) {
      return to.hash ? { el: to.hash, top: anchorOffset(), behavior: 'smooth' } : false
    }
    const land = () => savedPosition ?? (to.hash ? { el: to.hash, top: anchorOffset(), behavior: 'instant' as const } : { left: 0, top: 0, behavior: 'instant' as const })
    if (from === START_LOCATION) return land()
    // Wait for the new page to exist before measuring where to land.
    return new Promise(resolve => useNuxtApp().hooks.hookOnce('page:finish', () => { requestAnimationFrame(() => resolve(land())) }))
  }
}
