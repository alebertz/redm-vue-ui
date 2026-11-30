<template>
  <div class="rdr-panel" :class="panelClasses">
    <slot></slot>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  padding: {
    type: String,
    default: 'xl',
    validator: (value) => ['none', 'sm', 'md', 'lg', 'xl'].includes(value)
  },
  scrollable: {
    type: Boolean,
    default: false
  },
  variant: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'red'].includes(value)
  },
  fill: {
    type: Boolean,
    default: false
  }
})

const panelClasses = computed(() => ({
  [`rdr-panel--padding-${props.padding}`]: true,
  'rdr-panel--scrollable': props.scrollable,
  [`rdr-panel--${props.variant}`]: true,
  'rdr-panel--fill': props.fill
}))
</script>

<style scoped>
.rdr-panel {
  border: var(--rdr-border-hairline) solid transparent;
  border-image: var(--rdr-texture-bg) var(--rdr-slice-bg) fill / var(--rdr-frame-bg) stretch;
  width: 100%;
  display: flex;
  flex-direction: column;
}

.rdr-panel--fill {
  height: 100%;
}

.rdr-panel--red {
  border-image-source: var(--rdr-texture-bg-red);
}

.rdr-panel--padding-none {
  padding: 0;
}

.rdr-panel--padding-sm {
  padding: var(--rdr-space-2);
}

.rdr-panel--padding-md {
  padding: var(--rdr-space-4);
}

.rdr-panel--padding-lg {
  padding: var(--rdr-space-6);
}

.rdr-panel--padding-xl {
  padding: var(--rdr-space-10);
}

.rdr-panel--scrollable {
  overflow-y: auto;
}
</style>
