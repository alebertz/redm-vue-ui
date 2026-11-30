<template>
  <div class="rdr-surface" :class="surfaceClasses">
    <slot />
  </div>
</template>

<script setup>
import { computed } from 'vue'

/**
 * The single container primitive for NEW code.
 * RdrCard (box texture, content tile) and RdrPanel (torn-paper bg texture,
 * full-bleed backdrop) stay untouched for backwards compatibility — reach for
 * RdrSurface with tone="default"/frame="engraved" instead of Card, and
 * tone="default"/frame="torn" instead of Panel.
 */
const props = defineProps({
  /** Named spacing step for inner padding. */
  padding: {
    type: String,
    default: 'md',
    validator: (v) => ['none', 'sm', 'md', 'lg', 'xl'].includes(v)
  },
  /** Surface treatment. */
  tone: {
    type: String,
    default: 'default',
    validator: (v) => ['default', 'raised', 'sunken', 'red'].includes(v)
  },
  /** Edge treatment. Sharp corners always; "torn" reuses the panel paper texture. */
  frame: {
    type: String,
    default: 'engraved',
    validator: (v) => ['none', 'hairline', 'engraved', 'torn'].includes(v)
  },
  /** Clip + scroll overflowing content. */
  scrollable: {
    type: Boolean,
    default: false
  }
})

const surfaceClasses = computed(() => [
  `rdr-surface--padding-${props.padding}`,
  `rdr-surface--tone-${props.tone}`,
  `rdr-surface--frame-${props.frame}`,
  { 'rdr-surface--scrollable': props.scrollable }
])
</script>

<style scoped>
.rdr-surface {
  position: relative;
  isolation: isolate;
  box-sizing: border-box;
  border-radius: 0;
  color: var(--rdr-color-text);
  font-family: var(--rdr-font-body);
  min-width: 0;
  /* Padding scale resolves through this indirection so the torn frame can
     guarantee its minimum clearance per side (see frame-torn below). */
  --rdr-surface-pad: var(--rdr-space-4);
  padding: var(--rdr-surface-pad);
}

/* ---- Padding scale (unified with Card/Panel: none/8/16/24/40) ---- */
.rdr-surface--padding-none { --rdr-surface-pad: 0; }
.rdr-surface--padding-sm { --rdr-surface-pad: var(--rdr-space-2); }
.rdr-surface--padding-md { --rdr-surface-pad: var(--rdr-space-4); }
.rdr-surface--padding-lg { --rdr-surface-pad: var(--rdr-space-6); }
.rdr-surface--padding-xl { --rdr-surface-pad: var(--rdr-space-10); }

/* ---- Tones (box tones are nine-sliced; the tint color shows through the art) ---- */
.rdr-surface--tone-default {
  border: var(--rdr-border-hairline) solid transparent;
  border-image: var(--rdr-texture-box) var(--rdr-slice-box) fill / var(--rdr-frame-box) stretch;
  background-color: var(--rdr-color-surface);
}

.rdr-surface--tone-raised {
  border: var(--rdr-border-hairline) solid transparent;
  border-image: var(--rdr-texture-box) var(--rdr-slice-box) fill / var(--rdr-frame-box) stretch;
  background-color: var(--rdr-color-surface-hover);
}

.rdr-surface--tone-sunken {
  background-color: var(--rdr-color-background);
}

.rdr-surface--tone-red {
  border: var(--rdr-border-hairline) solid transparent;
  border-image: var(--rdr-texture-box-red) var(--rdr-slice-box-red) fill / var(--rdr-frame-box-red) stretch;
  background-color: var(--rdr-color-surface-red);
}

/* ---- Frames (the hairline is an inset ring so it stays visible over nine-sliced tones) ---- */
.rdr-surface--frame-hairline {
  box-shadow: inset 0 0 0 var(--rdr-border-hairline) var(--rdr-color-border);
}

.rdr-surface--frame-engraved::before {
  content: "";
  position: absolute;
  inset: 0;
  border: var(--rdr-border-hairline) solid transparent;
  border-image: var(--rdr-border-image);
  opacity: var(--rdr-border-image-opacity);
  pointer-events: none;
  z-index: 0;
  border-radius: 0;
}

.rdr-surface--frame-torn {
  border: var(--rdr-border-hairline) solid transparent;
  border-image: var(--rdr-texture-bg) var(--rdr-slice-bg) fill / var(--rdr-frame-bg) stretch;
  background-color: var(--rdr-color-surface);
  /* Torn art is ragged up to 22px deep: content starts clear of the frame
     on every side no matter how small the padding prop is. max() keeps an
     explicitly larger lg/xl pad where the author asked for more room —
     the frame never flattens, the content never touches it. */
  padding-top: max(var(--rdr-surface-pad), var(--rdr-torn-inset-top));
  padding-right: max(var(--rdr-surface-pad), var(--rdr-torn-inset-right));
  padding-bottom: max(var(--rdr-surface-pad), var(--rdr-torn-inset-bottom));
  padding-left: max(var(--rdr-surface-pad), var(--rdr-torn-inset-left));
}

.rdr-surface--tone-red.rdr-surface--frame-torn {
  border-image-source: var(--rdr-texture-bg-red);
  background-color: var(--rdr-color-surface-red);
}

.rdr-surface--scrollable {
  overflow-y: auto;
}
</style>
