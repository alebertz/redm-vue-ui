<template>
  <div class="rdr-row" :class="rowClasses">
    <slot />
  </div>
</template>

<script setup>
import { computed } from 'vue'

/** Horizontal flex. Gap only — never margins. */
const props = defineProps({
  /** Named spacing step. */
  gap: {
    type: String,
    default: 'md',
    validator: (v) => ['none', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'].includes(v)
  },
  /** Cross-axis alignment. */
  align: {
    type: String,
    default: 'center',
    validator: (v) => ['start', 'center', 'end', 'stretch'].includes(v)
  },
  /** Main-axis distribution. */
  justify: {
    type: String,
    default: 'start',
    validator: (v) => ['start', 'center', 'end', 'between', 'around'].includes(v)
  },
  /** Allow wrapping onto multiple lines. */
  wrap: {
    type: Boolean,
    default: false
  }
})

const rowClasses = computed(() => [
  `rdr-row--gap-${props.gap}`,
  `rdr-row--align-${props.align}`,
  `rdr-row--justify-${props.justify}`,
  { 'rdr-row--wrap': props.wrap }
])
</script>

<style scoped>
.rdr-row {
  display: flex;
  flex-direction: row;
  min-width: 0;
}

.rdr-row--wrap {
  flex-wrap: wrap;
}

.rdr-row--gap-none { gap: 0; }
.rdr-row--gap-xs { gap: var(--rdr-space-1); }
.rdr-row--gap-sm { gap: var(--rdr-space-2); }
.rdr-row--gap-md { gap: var(--rdr-space-3); }
.rdr-row--gap-lg { gap: var(--rdr-space-4); }
.rdr-row--gap-xl { gap: var(--rdr-space-6); }
.rdr-row--gap-2xl { gap: var(--rdr-space-10); }

.rdr-row--align-start { align-items: flex-start; }
.rdr-row--align-center { align-items: center; }
.rdr-row--align-end { align-items: flex-end; }
.rdr-row--align-stretch { align-items: stretch; }

.rdr-row--justify-start { justify-content: flex-start; }
.rdr-row--justify-center { justify-content: center; }
.rdr-row--justify-end { justify-content: flex-end; }
.rdr-row--justify-between { justify-content: space-between; }
.rdr-row--justify-around { justify-content: space-around; }
</style>
