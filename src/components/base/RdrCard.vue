<template>
  <div class="rdr-card" :class="cardClasses">
    <slot></slot>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  padding: {
    type: String,
    default: 'md',
    validator: (value) => ['none', 'sm', 'md', 'lg', 'xl'].includes(value)
  },
  scrollable: {
    type: Boolean,
    default: false
  },
  fill: {
    type: Boolean,
    default: false
  }
})

const cardClasses = computed(() => ({
  [`rdr-card--padding-${props.padding}`]: true,
  'rdr-card--scrollable': props.scrollable,
  'rdr-card--fill': props.fill
}))
</script>

<style scoped>
.rdr-card {
  border: var(--rdr-border-hairline) solid transparent;
  border-image: var(--rdr-texture-box) var(--rdr-slice-box) fill / var(--rdr-frame-box) stretch;
}

.rdr-card--padding-none {
  padding: 0;
}

.rdr-card--padding-sm {
  padding: var(--rdr-space-2);
}

.rdr-card--padding-md {
  padding: var(--rdr-space-4);
}

.rdr-card--padding-lg {
  padding: var(--rdr-space-6);
}

.rdr-card--padding-xl {
  padding: var(--rdr-space-10);
}

.rdr-card--fill {
  height: 100%;
}

.rdr-card--scrollable {
  overflow-y: auto;
}
</style>
