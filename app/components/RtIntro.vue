<script setup lang="ts">
// "Take the glass — find the subject": the homepage's one-time intro. A blurred front
// page sits under a magnifying glass that follows the pointer; holding it over the
// "Wanted" notice locks on, zooms in, stamps IDENTIFIED and hands the page over.
// Ported from the reference broadsheet; the whole scene is driven from one function
// of (offset, rotation, progress) so every frame is a pure style update.
import { finishIntro, markIntroSeen } from '~/utils/intro'

interface Geo { W: number, H: number, R: number, bw: number, bh: number }
type Frame = Record<'focusFilter' | 'zoomTransform' | 'zoomOpacity' | 'zoomFilter' | 'winTransform' | 'magTransform' | 'spotTransform' | 'dimOpacity' | 'lensTransform' | 'lensOpacity' | 'sheetOpacity' | 'stampOpacity' | 'stampTransform' | 'hintOpacity', string>

const columns = ['The Morning Brief', 'Notes from the Desk', 'Field Report', 'Late Edition', 'On the Record']
const lineClass = (row: number, col: number) => {
  const n = (7 * row + 5 * col) % 13
  return n === 0 ? 'x' : n % 4 === 0 ? 's' : ''
}

/** Piecewise-linear interpolation of `v` across `stops` → `values`. */
function lerp(v: number, stops: number[], values: number[]) {
  if (v <= stops[0]!) return values[0]!
  for (let i = 1; i < stops.length; i++) {
    if (v <= stops[i]!) {
      const t = (v - stops[i - 1]!) / (stops[i]! - stops[i - 1]!)
      return values[i - 1]! + (values[i]! - values[i - 1]!) * t
    }
  }
  return values[values.length - 1]!
}
const lensRadius = (w: number, h: number) => Math.round(Math.min(104, Math.max(82, 0.12 * Math.min(w, h))))

/** The whole scene at lens offset (x, y), rotation r and progress p (0.48 hunting → 1 done). */
function frame({ W, H, R }: Geo, x: number, y: number, r: number, p: number, hint: boolean): Frame {
  let dx = x, dy = y, rot = r
  if (p > 0.5 && p < 0.59) { // a short tremor as the glass locks on
    const t = (p - 0.5) / 0.09, k = 1 - t
    dx += 8 * Math.sin(t * Math.PI * 11) * k
    dy += 5 * Math.cos(t * Math.PI * 9) * k
    rot += 5 * Math.sin(t * Math.PI * 13) * k
  }
  const cx = W / 2 + dx, cy = H / 2 + dy
  const out = Math.min(1, Math.max(0, (p - 0.94) / 0.06))
  const ease = out < 0.5 ? 4 * out ** 3 : 1 - (-2 * out + 2) ** 3 / 2
  const blur = 5 * ease
  const focus = lerp(p, [0.93, 0.96, 0.99, 1], [0, 10, 3, 0])
  return {
    focusFilter: focus > 0.1 ? `blur(${focus}px)` : 'none',
    zoomTransform: `scale(${lerp(p, [0.94, 0.98, 1], [1, 1.035, 1.02])})`,
    zoomOpacity: String(1 - ease),
    zoomFilter: blur > 0.01 ? `blur(${blur}px)` : 'none',
    winTransform: `translate(${cx - R}px, ${cy - R}px)`,
    magTransform: `translate(${R - 1.9 * cx}px, ${R - 1.9 * cy}px) scale(1.9)`,
    spotTransform: `translate(${dx}px, ${dy}px)`,
    dimOpacity: String(lerp(p, [0.48, 0.56], [0, 0.3])),
    lensTransform: `translate(${dx}px, ${dy}px) rotate(${rot}deg)`,
    lensOpacity: String(lerp(p, [0.68, 0.74], [1, 0])),
    sheetOpacity: String(lerp(p, [0.66, 0.74], [0, 1])),
    stampOpacity: String(lerp(p, [0.76, 0.785], [0, 1])),
    stampTransform: `translateY(${lerp(p, [0.76, 0.798], [-54, 0])}px) scale(${lerp(p, [0.76, 0.798, 0.83, 0.86], [2, 0.8, 1.1, 1])}) rotate(${lerp(p, [0.76, 0.86], [-14, -10])}deg)`,
    hintOpacity: hint ? '1' : '0'
  }
}

const gone = ref(false)
const exiting = ref(false)
const coarse = ref(false)

const root = ref<HTMLElement>()
const focus = ref<HTMLElement>()
const zoom = ref<HTMLElement>()
const win = ref<HTMLElement>()
const mag = ref<HTMLElement>()
const spot = ref<HTMLElement>()
const dim = ref<HTMLElement>()
const lens = ref<HTMLElement>()
const sheet = ref<HTMLElement>()
const stamp = ref<HTMLElement>()
const hint = ref<HTMLElement>()

let geo: Geo = { W: 1200, H: 800, R: 96, bw: 1200, bh: 800 }
let pose = { x: 0, y: 0, r: -10, p: 0.48 }
let raf = 0
let finishing = false

function apply(f: Frame) {
  if (focus.value) {
    focus.value.style.backdropFilter = f.focusFilter
    focus.value.style.setProperty('-webkit-backdrop-filter', f.focusFilter)
  }
  if (zoom.value) Object.assign(zoom.value.style, { transform: f.zoomTransform, opacity: f.zoomOpacity, filter: f.zoomFilter })
  if (win.value) win.value.style.transform = f.winTransform
  if (mag.value) mag.value.style.transform = f.magTransform
  if (spot.value) spot.value.style.transform = f.spotTransform
  if (dim.value) dim.value.style.opacity = f.dimOpacity
  if (lens.value) Object.assign(lens.value.style, { transform: f.lensTransform, opacity: f.lensOpacity })
  if (sheet.value) sheet.value.style.opacity = f.sheetOpacity
  if (stamp.value) Object.assign(stamp.value.style, { transform: f.stampTransform, opacity: f.stampOpacity })
  if (hint.value) hint.value.style.opacity = f.hintOpacity
}

function measure() {
  const W = window.innerWidth || 1200, H = window.innerHeight || 800
  const box = root.value?.getBoundingClientRect()
  geo = { W, H, R: lensRadius(W, H), bw: box?.width || W, bh: box?.height || H }
  const d = `${2 * geo.R}px`
  if (win.value) Object.assign(win.value.style, { width: d, height: d })
  if (mag.value) Object.assign(mag.value.style, { width: `${geo.bw}px`, height: `${geo.bh}px` })
  spot.value?.style.setProperty('--s0', `${geo.R - 4}px`)
  spot.value?.style.setProperty('--s1', `${geo.R + 200}px`)
  if (lens.value) Object.assign(lens.value.style, { width: d, height: d, marginLeft: `${-geo.R}px`, marginTop: `${-geo.R}px` })
}

function finish() {
  if (finishing) return
  finishing = true
  cancelAnimationFrame(raf)
  markIntroSeen()
  exiting.value = true
  setTimeout(() => {
    gone.value = true
    window.scrollTo(0, 0)
    finishIntro()
  }, 460)
}

// Hunt: the glass trails the pointer; idle for 1.2s and it drifts to the notice on its own.
// Holding it near the centre for 250ms (after a moment's grace) locks on.
let target = { x: 0, y: 0 }
let lastMove = 0
function onPointer(e: PointerEvent) {
  target = { x: e.clientX - geo.W / 2, y: e.clientY - geo.H / 2 }
  lastMove = performance.now()
}
function hunt() {
  const start = performance.now()
  lastMove = start
  let heldSince = 0
  const tick = (now: number) => {
    if (now - lastMove > 1200) {
      target.x += (0 - target.x) * 0.05
      target.y += (0 - target.y) * 0.05
    }
    pose.x += (target.x - pose.x) * 0.12
    pose.y += (target.y - pose.y) * 0.12
    apply(frame(geo, pose.x, pose.y, -10, pose.p, true))
    if (Math.hypot(pose.x, pose.y) < 0.6 * geo.R && now - start > 800) {
      if (!heldSince) heldSince = now
      else if (now - heldSince > 250) return lock()
    }
    else heldSince = 0
    raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
}

// Locked: snap to centre, then run the zoom → sheet → stamp sequence.
function lock() {
  window.removeEventListener('pointermove', onPointer)
  const from = { x: pose.x, y: pose.y }
  let t0 = 0
  const tick = (now: number) => {
    if (!t0) t0 = now
    const snap = 1 - (1 - Math.min(1, (now - t0) / 320)) ** 3
    const run = Math.min(1, (now - t0 - 320) / 2400)
    pose = { x: from.x * (1 - snap), y: from.y * (1 - snap), r: -10 + 12 * snap, p: run > 0 ? 0.48 + 0.52 * run : pose.p }
    apply(frame(geo, pose.x, pose.y, pose.r, pose.p, false))
    if (run >= 1) return void setTimeout(finish, 320)
    raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') finish()
}
function onResize() {
  measure()
  apply(frame(geo, pose.x, pose.y, pose.r, pose.p, !finishing))
}

onMounted(() => {
  if (document.documentElement.classList.contains('rt-intro-seen')) {
    gone.value = true
    return
  }
  coarse.value = window.matchMedia('(pointer: coarse)').matches
  const W = window.innerWidth || 1200, H = window.innerHeight || 800
  pose = { x: -0.3 * W, y: -0.2 * H, r: -10, p: 0.48 }
  target = { x: pose.x, y: pose.y }
  measure()
  apply(frame(geo, pose.x, pose.y, pose.r, pose.p, true))
  window.addEventListener('pointermove', onPointer, { passive: true })
  window.addEventListener('keydown', onKey)
  window.addEventListener('resize', onResize)
  hunt()
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('pointermove', onPointer)
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <div v-if="!gone" ref="root" class="fm-intro" :class="{ 'fm-intro--exit': exiting }">
    <div ref="focus" class="fm-focus" aria-hidden="true" />
    <div ref="zoom" class="fm-zoom" aria-hidden="true">
      <div class="fm-scene fm-scene--base">
        <div v-for="(title, col) in columns" :key="title" class="fm-col">
          <div class="fm-col-h">{{ title }}</div>
          <div class="fm-col-r" />
          <div v-for="row in 60" :key="row" class="fm-col-l" :class="lineClass(row - 1, col)" />
        </div>
        <div class="fm-masthead"><div class="fm-masthead-k">Wanted</div><div class="fm-masthead-t">Rishi Gurung</div><div class="fm-masthead-r" /></div>
      </div>
      <div ref="win" class="fm-magwin">
        <div ref="mag" class="fm-maginner">
          <div class="fm-scene fm-scene--mag">
            <div v-for="(title, col) in columns" :key="title" class="fm-col">
              <div class="fm-col-h">{{ title }}</div>
              <div class="fm-col-r" />
              <div v-for="row in 60" :key="row" class="fm-col-l" :class="lineClass(row - 1, col)" />
            </div>
            <div class="fm-masthead"><div class="fm-masthead-k">Wanted</div><div class="fm-masthead-t">Rishi Gurung</div><div class="fm-masthead-r" /></div>
          </div>
        </div>
      </div>
      <div ref="spot" class="fm-spot" />
      <div ref="dim" class="fm-dim" style="opacity: 0" />
      <div ref="lens" class="fm-lens">
        <div class="fm-lens-handle" />
        <div class="fm-lens-glass" />
        <div class="fm-lens-rim" />
      </div>
      <div class="fm-grain" />
      <div ref="sheet" class="fm-sheet" style="opacity: 0" />
      <div class="fm-stampwrap">
        <div ref="stamp" class="fm-stampmove" style="opacity: 0"><div class="fm-stamp">Identified</div></div>
      </div>
    </div>
    <div ref="hint" class="fm-hint">{{ coarse ? 'Drag the glass to find the subject' : 'Take the glass to find the subject' }}</div>
    <button class="fm-skip" type="button" @click="finish">Skip intro →</button>
  </div>
</template>

<style>
/* Global (not scoped): the overlay must sit above the whole page, and .rt-intro-seen
   on <html> — set by the head script before paint — hides it for returning visitors. */
.rt-intro-seen .fm-intro { display: none; }
.fm-intro { position: fixed; inset: 0; z-index: 9999; overflow: hidden; cursor: none; touch-action: none; background: transparent; transition: opacity 0.45s; }
.fm-intro--exit { opacity: 0; pointer-events: none; }
.fm-zoom { position: absolute; inset: 0; background: #f4f1e9; transform-origin: 50% 50%; }
.fm-focus { position: absolute; inset: 0; pointer-events: none; }
.fm-spot {
  position: absolute; top: 50%; left: 50%; z-index: 4; width: 240vw; height: 240vh; margin: -120vh 0 0 -120vw;
  pointer-events: none; will-change: transform;
  background: radial-gradient(circle at 50% 50%, transparent var(--s0), #16140f42 var(--s1), #16140f6b 58%);
}
.fm-dim { position: absolute; inset: 0; z-index: 4; pointer-events: none; will-change: opacity; background: #16140f; }
.fm-sheet { position: absolute; inset: 0; z-index: 8; pointer-events: none; will-change: opacity; background: #fbfaf5; }
.fm-stampwrap { position: absolute; inset: 0; z-index: 9; display: flex; align-items: center; justify-content: center; pointer-events: none; }
.fm-hint {
  position: absolute; bottom: 30px; left: 50%; z-index: 8; transform: translateX(-50%); pointer-events: none; transition: opacity 0.3s ease;
  font: 700 11px/1.5 var(--rt-gothic); letter-spacing: 0.26em; text-transform: uppercase; color: #45413a; text-align: center;
}
.fm-grain { position: absolute; inset: 0; z-index: 5; pointer-events: none; opacity: 0.5; background-image: radial-gradient(#16140f29 0.6px, #0000 0.7px); background-size: 3px 3px; }
.fm-scene { position: absolute; inset: 0; box-sizing: border-box; display: flex; align-items: center; justify-content: center; padding: 4vh 3vw; pointer-events: none; }
.fm-scene--base { opacity: 0.5; filter: blur(2.6px); will-change: transform; }
.fm-scene--mag { opacity: 0.96; }
.fm-magwin { position: absolute; top: 0; left: 0; overflow: hidden; border-radius: 50%; pointer-events: none; will-change: transform; }
.fm-maginner { position: absolute; top: 0; left: 0; transform-origin: 0 0; will-change: transform; }
.fm-col { box-sizing: border-box; display: flex; flex: 1 1 0; flex-direction: column; justify-content: center; max-width: 260px; overflow: hidden; border-left: 1px solid #16140f33; padding: 0 16px; }
.fm-col:first-child { border-left: 0; }
.fm-col-h { margin-bottom: 8px; text-align: center; font: 400 16px/1.05 var(--rt-display); color: #16140f; }
.fm-col-r { height: 2px; margin: 0 0 9px; background: #16140f; }
.fm-col-l { height: 5px; margin: 7px 0; background: #16140f6b; }
.fm-col-l.s { width: 70%; }
.fm-col-l.x { width: 64%; height: 10px; margin: 9px 0; background: #16140f; }
.fm-masthead { position: absolute; top: 50%; left: 50%; z-index: 3; transform: translate(-50%, -50%); padding: 14px 34px; text-align: center; background: #f4f1e9; }
.fm-masthead-k { margin-bottom: 4px; font: 900 10px/1.5 var(--rt-gothic); letter-spacing: 0.32em; text-transform: uppercase; color: #16140f; }
.fm-masthead-t { white-space: nowrap; font: 400 14px/1.05 var(--rt-display); color: #16140f; }
.fm-masthead-r { width: 80%; height: 2px; margin: 7px auto 0; background: #16140f; }
.fm-lens { position: absolute; top: 50%; left: 50%; z-index: 6; width: 184px; height: 184px; margin: -92px 0 0 -92px; pointer-events: none; will-change: transform, opacity; }
.fm-lens-glass { position: absolute; inset: 0; border-radius: 50%; background: radial-gradient(circle at 32% 28%, #fbfaf580, #fbfaf500 46%), radial-gradient(circle at 70% 78%, #16140f0f, #16140f00 40%); box-shadow: 0 18px 40px #16140f52, inset 0 0 0 1px #16140f2e; }
.fm-lens-rim { position: absolute; inset: 0; border: 7px solid #16140f; border-radius: 50%; box-shadow: inset 0 0 0 3px #f4f1e9, inset 0 0 0 4px #16140f80; }
.fm-lens-handle { position: absolute; bottom: -50%; right: -4%; width: 40px; height: 76px; transform: rotate(-42deg); transform-origin: top; border-radius: 0 0 8px 8px; background: #16140f; box-shadow: inset 2px 0 #fbfaf529; }
.fm-stampmove { will-change: transform, opacity; }
.fm-stamp {
  white-space: nowrap; filter: url(#fm-rough); border: 5px solid #a6382c; border-radius: 7px; background: #fbfaf5; padding: 11px 26px;
  font: 900 clamp(22px, 3.9vw, 46px)/1.5 var(--rt-gothic); letter-spacing: 0.14em; text-transform: uppercase; color: #a6382c;
  box-shadow: inset 0 0 0 2px #a6382c59, 0 10px 26px #16140f38;
}
.fm-skip {
  position: absolute; top: 18px; right: 22px; z-index: 9; cursor: pointer; border: 1px solid #16140f66; background: #f4f1e9; padding: 7px 12px;
  font: 600 11px/1.5 var(--rt-gothic); letter-spacing: 0.18em; text-transform: uppercase; color: #45413a; transition: color 0.2s, border-color 0.2s, background 0.2s;
}
.fm-skip:hover { border-color: #16140f; background: #16140f; color: #f4f1e9; }
@media (max-width: 640px) {
  .fm-scene { padding: 3vh 5vw; }
  .fm-col { padding: 0 10px; }
  .fm-col:nth-child(n + 4) { display: none; }
  .fm-col-h { margin-bottom: 6px; font-size: 13px; }
  .fm-masthead { padding: 11px 20px; }
  .fm-masthead-t { font-size: 12px; }
  .fm-masthead-k { font-size: 9px; letter-spacing: 0.28em; }
  .fm-hint { bottom: 22px; }
  .fm-skip { top: 14px; right: 14px; }
}
@media (prefers-reduced-motion: reduce) { .fm-intro { display: none; } }
</style>
