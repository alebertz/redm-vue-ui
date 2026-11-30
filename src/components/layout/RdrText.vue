<template>
  <component :is="as" class="rdr-text" :class="textClasses">
    <slot />
  </component>
</template>

<script setup>
import { computed } from 'vue'

/** The one sanctioned way to set type. Closed roles over the three existing faces. */
const props = defineProps({
  /** Element override. */
  as: {
    type: String,
    default: 'p'
  },
  /** Typographic role. display = Chinese Rocks; title = RDR Lino; rest = Hapna Slab. */
  variant: {
    type: String,
    default: 'body',
    validator: (v) => ['body', 'label', 'value', 'caption', 'title', 'display'].includes(v)
  },
  /** Color role. */
  tone: {
    type: String,
    default: 'default',
    validator: (v) => ['default', 'muted', 'accent', 'danger'].includes(v)
  },
  /** Single-line ellipsis. */
  truncate: {
    type: Boolean,
    default: false
  }
})

const textClasses = computed(() => [
  `rdr-text--${props.variant}`,
  `rdr-text--tone-${props.tone}`,
  { 'rdr-text--truncate': props.truncate }
])
</script>

<style scoped>
.rdr-text {
  font-weight: normal;
}

.rdr-text--display {
  font-family: var(--rdr-font-decorative);
  font-size: var(--rdr-font-size-3xl);
  line-height: var(--rdr-line-height-3xl);
  letter-spacing: var(--rdr-tracking-display);
}

.rdr-text--title {
  font-family: var(--rdr-font-title);
  font-size: var(--rdr-font-size-xl);
  line-height: var(--rdr-line-height-xl);
}

.rdr-text--body {
  font-family: var(--rdr-font-body);
  font-size: var(--rdr-font-size-md);
  line-height: var(--rdr-line-height-md);
}

.rdr-text--label {
  font-family: var(--rdr-font-body);
  font-size: var(--rdr-font-size-sm);
  line-height: var(--rdr-line-height-sm);
  letter-spacing: var(--rdr-tracking-label);
  text-transform: uppercase;
}

.rdr-text--value {
  font-family: var(--rdr-font-body);
  font-size: var(--rdr-font-size-md);
  line-height: var(--rdr-line-height-md);
}

.rdr-text--caption {
  font-family: var(--rdr-font-body);
  font-size: var(--rdr-font-size-xs);
  line-height: var(--rdr-line-height-xs);
}

.rdr-text--tone-default { color: var(--rdr-color-text); }
.rdr-text--tone-muted { color: var(--rdr-color-text-muted); }
.rdr-text--tone-accent { color: var(--rdr-color-primary); }
.rdr-text--tone-danger { color: var(--rdr-color-danger); }

.rdr-text--truncate {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
