// The homepage intro ("take the glass — find the subject") plays once per visitor.
// A blocking head script (see nuxt.config) marks <html> with .rt-intro-seen before
// first paint when it should not play, so the server-rendered overlay never flashes.
export const INTRO_COOKIE = 'rt_intro_seen'
export const INTRO_DONE_EVENT = 'rt-intro-done'

let finished = false

/** True while the intro overlay is on screen and has not been dismissed. */
export function introPending(): boolean {
  if (finished) return false
  return document.querySelector('.fm-intro') !== null && !document.documentElement.classList.contains('rt-intro-seen')
}

/** Run `fn` now, or as soon as the intro hands the page over. Returns a cleanup. */
export function whenIntroDone(fn: () => void): () => void {
  if (!introPending()) {
    fn()
    return () => {}
  }
  window.addEventListener(INTRO_DONE_EVENT, fn, { once: true })
  return () => window.removeEventListener(INTRO_DONE_EVENT, fn)
}

export function markIntroSeen() {
  try { document.cookie = `${INTRO_COOKIE}=1; path=/; SameSite=Lax` } catch { /* cookies unavailable */ }
}

export function finishIntro() {
  finished = true
  window.dispatchEvent(new Event(INTRO_DONE_EVENT))
}

/** Footer fingerprint: forget the visit and play the intro again. */
export function replayIntro() {
  try { document.cookie = `${INTRO_COOKIE}=; path=/; max-age=0` } catch { /* cookies unavailable */ }
  window.location.href = '/'
}
