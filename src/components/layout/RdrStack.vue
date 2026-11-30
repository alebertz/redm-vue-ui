<template>
  <div class="rdr-stack" :class="stackClasses">
    <slot />
  </div>
</template>

<script setup>
import { computed } from 'vue'

/** Vertical flow. Gap only — never margins. */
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
    default: 'stretch',
    validator: (v) => ['start', 'center', 'end', 'stretch'].includes(v)
  },
  /** Render as inline-flex instead of flex. */
  inline: {
    type: Boolean,
    default: false
  }
})

const stackClasses = computed(() => [
  `rdr-stack--gap-${props.gap}`,
  `rdr-stack--align-${props.align}`,
  { 'rdr-stack--inline': props.inline }
])
</script>

<style scoped>
.rdr-stack {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.rdr-stack--inline {
  display: inline-flex;
}

.rdr-stack--gap-none { gap: 0; }
.rdr-stack--gap-xs { gap: var(--rdr-space-1); }
.rdr-stack--gap-sm { gap: var(--rdr-space-2); }
.rdr-stack--gap-md { gap: var(--rdr-space-3); }
.rdr-stack--gap-lg { gap: var(--rdr-space-4); }
.rdr-stack--gap-xl { gap: var(--rdr-space-6); }
.rdr-stack--gap-2xl { gap: var(--rdr-space-10); }

.rdr-stack--align-start { align-items: flex-start; }
.rdr-stack--align-center { align-items: center; }
.rdr-stack--align-end { align-items: flex-end; }
.rdr-stack--align-stretch { align-items: stretch; }
</style>
