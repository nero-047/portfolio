<script setup lang="ts">
// Stands in for a screenshot that cannot (or should not) be published: client systems
// with customer data, or builds with no approved capture. Says why, and what the system is.
defineProps<{ reason: string, line: string }>()
</script>

<template>
  <div class="redacted" role="img" :aria-label="`${line}. Screenshot withheld: ${reason}.`">
    <div class="redacted__bars" aria-hidden="true">
      <span /><span /><span class="short" /><span /><span class="short" />
    </div>
    <div class="redacted__body" aria-hidden="true">
      <span class="redacted__stamp">Classified</span>
      <span class="redacted__reason">{{ reason }}</span>
      <span class="redacted__line">{{ line }}</span>
    </div>
  </div>
</template>

<style scoped>
.redacted {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; overflow: hidden;
  background: repeating-linear-gradient(135deg, rgba(22, 20, 15, 0.05) 0 2px, transparent 2px 9px), var(--rt-paper-deep);
}
/* Blacked-out lines of a document, behind the stamp. */
.redacted__bars { position: absolute; inset: 14% 10%; display: flex; flex-direction: column; justify-content: space-between; opacity: 0.16; }
.redacted__bars span { height: 9px; background: var(--rt-ink); }
.redacted__bars .short { width: 62%; }
.redacted__body { position: relative; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 0 16px; text-align: center; }
.redacted__stamp {
  transform: rotate(-6deg); filter: url(#fm-rough); border: 3px solid var(--rt-stamp); background: rgba(251, 250, 245, 0.85);
  padding: 4px 14px; font: 900 13px/1.5 var(--rt-gothic); letter-spacing: 0.24em; text-transform: uppercase; color: var(--rt-stamp);
}
.redacted__reason { margin-top: 4px; font: 700 10px/1.4 var(--rt-gothic); letter-spacing: 0.14em; text-transform: uppercase; color: var(--rt-ink); }
.redacted__line { max-width: 30ch; font: 400 11px/1.45 var(--rt-mono); color: var(--rt-ink-soft); }
/* The case-file figure is several times larger than a grid print: scale the card with it. */
.redacted { container-type: size; }
@container (min-height: 240px) {
  .redacted__body { gap: 12px; }
  .redacted__stamp { border-width: 4px; padding: 8px 24px; font-size: 24px; }
  .redacted__reason { font-size: 13px; }
  .redacted__line { max-width: 40ch; font-size: 14px; }
}
</style>
