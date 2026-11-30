<template>
  <!-- Root IS the framed card: no wrapper to forget, no frame to omit. -->
  <RdrSurface padding="md" frame="hairline">
    <RdrStack gap="xs">
      <RdrText variant="label" tone="muted">{{ label }}</RdrText>
      <!-- Slot wins when provided (and keeps author classes such as
        rdr-num for tabular figures); the prop covers the common case. -->
      <RdrText variant="title"><slot>{{ value }}</slot></RdrText>
      <RdrText v-if="caption || $slots.caption" variant="caption" tone="muted">
        <slot name="caption">{{ caption }}</slot>
      </RdrText>
    </RdrStack>
  </RdrSurface>
</template>

<script setup>
import RdrSurface from './RdrSurface.vue'
import RdrStack from './RdrStack.vue'
import RdrText from './RdrText.vue'

/**
 * RdrStat — one key figure as a framed card. This exact composition
 * (muted label over title value in a hairline surface) is the approved
 * dashboard strip; making it a component means it renders identically
 * every time instead of being reinvented per screen.
 *
 * Props (closed):
 * - label: muted uppercase caption above the value.
 * - value: the figure. String or number; default slot overrides it.
 * - caption: optional muted hint below the value (or slot="caption").
 *
 * Numbers: values stay LEFT-aligned — the eye tracks the label edge down
 * the strip, and right alignment would stagger it. Slotted values keep
 * author classes, so rdr-num can supply tabular figures where it helps.
 * Uses only the kit's own type roles (label / title / caption).
 */
defineProps({
  /** Muted uppercase caption above the value. */
  label: {
    type: String,
    default: ''
  },
  /** The figure. Ignored when the default slot is provided. */
  value: {
    type: [String, Number],
    default: ''
  },
  /** Optional muted hint below the value. Ignored with slot="caption". */
  caption: {
    type: String,
    default: ''
  }
})
</script>
