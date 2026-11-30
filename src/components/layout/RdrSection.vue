<template>
  <section class="rdr-section" :class="`rdr-section--gap-${gap}`" :aria-labelledby="titleId">
    <div class="rdr-section__head">
      <div class="rdr-section__title">
        <component :is="`h${headingLevel}`" :id="titleId" class="rdr-section__heading">
          {{ title }}
        </component>
        <hr class="rdr-section__rule" aria-hidden="true" />
        <p v-if="description" class="rdr-section__description">{{ description }}</p>
      </div>
      <div v-if="$slots.actions" class="rdr-section__actions">
        <slot name="actions" />
      </div>
    </div>
    <div class="rdr-section__body">
      <slot />
    </div>
  </section>
</template>

<script setup>
import { useId } from 'vue'

/** Owns vertical rhythm for one screen block. Reuses the RdrHeader engraved-rule motif. */
const props = defineProps({
  /** Section title, rendered in the RDR Lino title face. */
  title: {
    type: String,
    required: true
  },
  /** One-line supporting copy under the rule. */
  description: {
    type: String,
    default: ''
  },
  /** Heading level for the title element. */
  headingLevel: {
    type: Number,
    default: 2,
    validator: (v) => [1, 2, 3].includes(v)
  },
  /** Named spacing step between header and body. */
  gap: {
    type: String,
    default: 'md',
    validator: (v) => ['none', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'].includes(v)
  }
})

const titleId = `rdr-section-title-${useId()}`
</script>

<style scoped>
.rdr-section {
  display: flex;
  flex-direction: column;
  gap: var(--rdr-space-4);
  min-width: 0;
}

.rdr-section--gap-none { gap: 0; }
.rdr-section--gap-xs { gap: var(--rdr-space-1); }
.rdr-section--gap-sm { gap: var(--rdr-space-2); }
.rdr-section--gap-md { gap: var(--rdr-space-4); }
.rdr-section--gap-lg { gap: var(--rdr-space-6); }
.rdr-section--gap-xl { gap: var(--rdr-space-8); }
.rdr-section--gap-2xl { gap: var(--rdr-space-10); }

.rdr-section__head {
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--rdr-space-4);
}

.rdr-section__title {
  min-width: 0;
}

.rdr-section__heading {
  font-family: var(--rdr-font-title);
  font-size: var(--rdr-font-size-xl);
  line-height: var(--rdr-line-height-xl);
  color: var(--rdr-color-text);
}

/* The familiar engraved rule from RdrHeader — same divider texture. */
.rdr-section__rule {
  border: none;
  height: var(--rdr-border-thick);
  background: var(--rdr-texture-divider);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  margin-top: var(--rdr-space-1);
  opacity: var(--rdr-divider-opacity);
}

.rdr-section__description {
  font-family: var(--rdr-font-body);
  font-size: var(--rdr-font-size-sm);
  line-height: var(--rdr-line-height-sm);
  color: var(--rdr-color-text-muted);
  margin-top: var(--rdr-space-2);
}

.rdr-section__actions {
  display: flex;
  align-items: center;
  gap: var(--rdr-space-2);
  flex-shrink: 0;
}

.rdr-section__body {
  display: flex;
  flex-direction: column;
  gap: inherit;
  min-width: 0;
}
</style>
