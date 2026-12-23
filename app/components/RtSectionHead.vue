<script setup lang="ts">
const props = defineProps<{ kicker: string, title: string, meta: string }>()
const words = computed(() => props.title.split(' '))
</script>

<template>
  <div class="rt-head">
    <div class="rt-head__row rv">
      <div>
        <span class="rt-head__kicker rv-fade">{{ kicker }}</span>
        <h2 class="rt-head__title">
          <template v-for="(word, i) in words" :key="i">{{ i ? ' ' : '' }}<span class="rv-word" :style="{ '--i': i }">{{ word }}</span></template>
        </h2>
      </div>
      <span class="rt-head__meta rv-fade">{{ meta }}</span>
    </div>
    <div class="rt-head__rule rv rv-rule" />
  </div>
</template>

<style scoped>
.rt-head { margin-bottom: 30px; }
.rt-head__row { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 20px; padding-bottom: 10px; }
.rt-head__kicker { font: 700 12px/1.5 var(--rt-gothic); letter-spacing: 0.18em; text-transform: uppercase; color: var(--rt-ink); }
.rt-head__title { margin: 6px 0 0; font: 400 clamp(30px, 4vw, 46px)/1.02 var(--rt-display); letter-spacing: -0.015em; }
.rt-head__meta { font: 600 12px/1.5 var(--rt-gothic); letter-spacing: 0.12em; text-transform: uppercase; color: var(--rt-ink-soft); }
.rt-head__rule { height: 4px; background: var(--rt-ink); }
@media (min-width: 600px) { .rt-head__meta { white-space: nowrap; } }
</style>
