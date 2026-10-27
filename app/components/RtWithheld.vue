<script setup lang="ts">
// The portrait frame's stand-in: no likeness is on file. Fills its (square) parent.
defineProps<{ compact?: boolean }>()
</script>

<template>
  <div class="withheld" :class="{ 'withheld--compact': compact }" role="img" aria-label="Photograph withheld">
    <svg class="withheld__figure" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="38" r="17" />
      <path d="M16 100c2-22 16-34 34-34s32 12 34 34Z" />
    </svg>
    <span class="withheld__stamp" aria-hidden="true">Photograph withheld</span>
  </div>
</template>

<style scoped>
.withheld {
  position: absolute; inset: 0; display: flex; align-items: flex-end; justify-content: center; padding-bottom: 16%; overflow: hidden;
  background: repeating-linear-gradient(135deg, rgba(22, 20, 15, 0.05) 0 2px, transparent 2px 9px), var(--rt-paper-deep);
}
/* A police-file silhouette: the shape of a person, no features. */
.withheld__figure { position: absolute; bottom: 0; width: 78%; height: 78%; fill: rgba(22, 20, 15, 0.2); }
.withheld__stamp {
  position: relative; transform: rotate(-8deg); filter: url(#fm-rough); border: 4px solid var(--rt-stamp); background: rgba(251, 250, 245, 0.88);
  padding: 8px 18px; font: 900 clamp(13px, 2.2vw, 18px)/1.4 var(--rt-gothic); letter-spacing: 0.2em; text-transform: uppercase; color: var(--rt-stamp);
}
/* Small frames (the 404 notice) carry their own stamp: show the silhouette alone. */
.withheld--compact .withheld__stamp { display: none; }
</style>
