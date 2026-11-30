<template>
  <div class="rdr-grid" :class="gridClasses" :style="gridStyle">
    <slot />
  </div>
</template>

<script setup>
import { computed } from 'vue'

/** CSS grid. Columns collapse to fewer tracks on narrow screens via media query. */
const props = defineProps({
  /** Fixed track count, or "auto" for minmax auto-fit. */
  columns: {
    type: [Number, String],
    default: 2,
    validator: (v) => v === 'auto' || [1, 2, 3, 4, 5, 6].includes(Number(v))
  },
  /** Minimum track width when columns="auto". Named step or any CSS length the theme allows. */
  min: {
    type: String,
    default: '220px'
  },
  /** Named spacing step. */
  gap: {
    type: String,
    default: 'md',
    validator: (v) => ['none', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'].includes(v)
  }
})

const gridClasses = computed(() => [
  props.columns === 'auto' ? 'rdr-grid--auto' : `rdr-grid--cols-${props.columns}`,
  `rdr-grid--gap-${props.gap}`
])

const gridStyle = computed(() => {
  if (props.columns === 'auto') return { '--rdr-grid-min': props.min }
  return {}
})
</script>

<style scoped>
.rdr-grid {
  display: grid;
  min-width: 0;
}

/* Grid children may be any element — including plain divs and tables with
   intrinsic min-content widths. The classic min-width:auto default lets a
   single wide child force its track (and the whole grid) past the
   container. Flooring children to zero keeps tracks inside the grid;
   genuine overflow (e.g. a wide table) is contained by the child itself,
   never by clipping here. */
.rdr-grid > * {
  min-width: 0;
}

.rdr-grid--cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
.rdr-grid--cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.rdr-grid--cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.rdr-grid--cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.rdr-grid--cols-5 { grid-template-columns: repeat(5, minmax(0, 1fr)); }
.rdr-grid--cols-6 { grid-template-columns: repeat(6, minmax(0, 1fr)); }

.rdr-grid--auto {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--rdr-grid-min, var(--rdr-space-16))), 1fr));
}

.rdr-grid--gap-none { gap: 0; }
.rdr-grid--gap-xs { gap: var(--rdr-space-1); }
.rdr-grid--gap-sm { gap: var(--rdr-space-2); }
.rdr-grid--gap-md { gap: var(--rdr-space-3); }
.rdr-grid--gap-lg { gap: var(--rdr-space-4); }
.rdr-grid--gap-xl { gap: var(--rdr-space-6); }
.rdr-grid--gap-2xl { gap: var(--rdr-space-10); }

/* Auto-collapse: one rule family, media queries throughout. */
@media (max-width: 900px) {
  .rdr-grid--cols-5,
  .rdr-grid--cols-6 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .rdr-grid--cols-4 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .rdr-grid--cols-2,
  .rdr-grid--cols-3,
  .rdr-grid--cols-4,
  .rdr-grid--cols-5,
  .rdr-grid--cols-6 {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
