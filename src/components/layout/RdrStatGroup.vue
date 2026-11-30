<template>
  <ul v-if="items.length" class="rdr-stat-group" :class="groupClasses" :aria-label="label || undefined">
    <li v-for="(item, i) in items" :key="item.key ?? i" class="rdr-stat-group__item">
      <RdrStat :label="item.label" :value="item.value" :caption="item.caption" />
    </li>
  </ul>
</template>

<script setup>
import { computed } from 'vue'
import RdrStat from './RdrStat.vue'

/**
 * RdrStatGroup — the dashboard strip. A data-driven row of RdrStat cards:
 * pass items, get the approved 4-column composition with zero assembly.
 * Renders a real list (ul > li), never anonymous divs; give it `label`
 * when the surrounding heading doesn't already name it.
 *
 * Props (closed):
 * - items: [{ label, value, caption? }] — the figures, in order.
 * - columns: 1|2|3|4|5|6 (default 4). Fixed-count strips only — auto-fit
 *   belongs to RdrGrid; a stat strip is a known number of figures.
 * - gap: named spacing step (default md, the approved rhythm).
 * - label: accessible name for the list when no visible heading covers it.
 */
const props = defineProps({
  /** The figures, in order. Each becomes one framed RdrStat card. */
  items: {
    type: Array,
    default: () => []
  },
  /** Fixed track count. Mirrors RdrGrid's closed set minus auto. */
  columns: {
    type: [Number, String],
    default: 4,
    validator: (v) => [1, 2, 3, 4, 5, 6].includes(Number(v))
  },
  /** Named spacing step between cards. */
  gap: {
    type: String,
    default: 'md',
    validator: (v) => ['none', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'].includes(v)
  },
  /** Accessible name for the list. Omit when a heading already names it. */
  label: {
    type: String,
    default: ''
  }
})

const groupClasses = computed(() => [
  `rdr-stat-group--cols-${props.columns}`,
  `rdr-stat-group--gap-${props.gap}`
])
</script>

<style scoped>
.rdr-stat-group {
  display: grid;
  min-width: 0;
  /* A list element, not a layout div: strip the UA list chrome (this is
     element normalization, same as body{margin:0} — not layout spacing). */
  list-style: none;
  margin: 0;
  padding: 0;
}

/* Children floor: a wide figure must compress inside its track, never
   force the strip past its container. */
.rdr-stat-group > * {
  min-width: 0;
}

.rdr-stat-group--cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
.rdr-stat-group--cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.rdr-stat-group--cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.rdr-stat-group--cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.rdr-stat-group--cols-5 { grid-template-columns: repeat(5, minmax(0, 1fr)); }
.rdr-stat-group--cols-6 { grid-template-columns: repeat(6, minmax(0, 1fr)); }

.rdr-stat-group--gap-none { gap: 0; }
.rdr-stat-group--gap-xs { gap: var(--rdr-space-1); }
.rdr-stat-group--gap-sm { gap: var(--rdr-space-2); }
.rdr-stat-group--gap-md { gap: var(--rdr-space-3); }
.rdr-stat-group--gap-lg { gap: var(--rdr-space-4); }
.rdr-stat-group--gap-xl { gap: var(--rdr-space-6); }
.rdr-stat-group--gap-2xl { gap: var(--rdr-space-10); }

/* Collapse points mirror RdrGrid exactly so stat strips behave like every
   other grid in the kit. If RdrGrid's breakpoints move, move these too. */
@media (max-width: 900px) {
  .rdr-stat-group--cols-5,
  .rdr-stat-group--cols-6 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .rdr-stat-group--cols-4 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .rdr-stat-group--cols-2,
  .rdr-stat-group--cols-3,
  .rdr-stat-group--cols-4,
  .rdr-stat-group--cols-5,
  .rdr-stat-group--cols-6 {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
