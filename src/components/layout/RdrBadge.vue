<template>
  <span class="rdr-badge" :class="badgeClasses" role="status">
    <span v-if="dot" class="rdr-badge__dot" aria-hidden="true" />
    <span class="rdr-badge__label"><slot /></span>
  </span>
</template>

<script setup>
import { computed } from 'vue'

/**
 * RdrBadge — one consistent treatment for stateful values (Awaiting answer,
 * Accepted, Refused, Listed, Not for sale, Tax, Payroll, Deposit…).
 *
 * Props (closed):
 * - tone: neutral (quiet, muted on dark) | positive (outlined parchment
 *   tag, never a fill) | warning (gilt on dark) | danger (bright-red text
 *   on a dark red tint — NEVER a solid fill) | accent (the single
 *   justified solid: brand-red fill, light text, reserved for the state
 *   that needs action now). Default: neutral.
 * - size: sm (20px, table cells) | md (24px) | lg (28px, headers and hero
 *   areas). Default: sm. Type steps down with the box (11/13/15px).
 * - dot: optional square signal stamp ahead of the label. Decorative
 *   (aria-hidden) — the LABEL text always carries the state, so colour is
 *   never the only channel. A badge is never a bare dot.
 *
 * Three-red separation (all readable at a glance):
 * - RdrButton solid (primary): DEEP oxblood fill, interactive, ≥28px.
 * - Badge accent: BRIGHT brand-red fill, static, ≤28px, no hover.
 * - Badge danger / form error: bright red as TEXT + ring/tint on dark —
 *   never a solid red area. Different lightness, different context.
 * - Badge positive is deliberately NOT red at all (outlined parchment),
 *   so warmth never reads as warning.
 *
 * Sharp corners throughout; the engraved frame reuses the kit's
 * crafting_outline border-image grammar (slice 30, fill) at a 4px width
 * tuned for 20px boxes. role="status" announces state changes.
 */
const props = defineProps({
  /** Meaning-mapped tone. Closed enum. */
  tone: {
    type: String,
    default: 'neutral',
    validator: (v) => ['neutral', 'positive', 'warning', 'danger', 'accent'].includes(v)
  },
  /** Closed box scale. sm is the table-cell voice. */
  size: {
    type: String,
    default: 'sm',
    validator: (v) => ['sm', 'md', 'lg'].includes(v)
  },
  /** Optional square signal stamp. Decorative: the label carries meaning. */
  dot: {
    type: Boolean,
    default: false
  }
})

const badgeClasses = computed(() => [
  `rdr-badge--tone-${props.tone}`,
  `rdr-badge--size-${props.size}`
])
</script>

<style scoped>
.rdr-badge {
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--rdr-space-1);
  box-sizing: border-box;
  border: var(--rdr-border-hairline) solid transparent;
  border-radius: 0;
  font-family: var(--rdr-font-body);
  letter-spacing: var(--rdr-tracking-label);
  text-transform: uppercase;
  line-height: 1;
  white-space: nowrap;
  /* Badges are read, not pressed: no pointer, no hover/active states. Ever. */
  cursor: default;
  user-select: none;
}

/* The kit's engraved frame, load-bearing: crafting_outline border-image
   with slice 30 and fill — corners paint 1:1 from the hand-drawn source.
   Do not replace with a plain border. Width is badge-scaled (4px). */
.rdr-badge::before {
  content: "";
  position: absolute;
  inset: 0;
  border: var(--rdr-border-hairline) solid transparent;
  border-image: var(--rdr-border-image);
  border-image-width: var(--rdr-frame-badge);
  opacity: var(--rdr-border-image-opacity);
  pointer-events: none;
  z-index: 0;
  border-radius: 0;
}

/* Square signal stamp — the kit is sharp-cornered; a round dot would be the
   only circle in the language. currentColor inherits the tone's signal. */
.rdr-badge__dot {
  width: 0.45em;
  height: 0.45em;
  background: currentColor;
  flex-shrink: 0;
  position: relative;
  z-index: 1;
}

.rdr-badge__label {
  position: relative;
  z-index: 1;
}

/* ---- Tones ---- */
.rdr-badge--tone-neutral {
  background: var(--rdr-color-surface);
  color: var(--rdr-color-text-muted);
}

.rdr-badge--tone-positive {
  /* Outlined, never filled: in a wall of terminal states the quietest
     structured treatment wins. Transparent ground, parchment hairline,
     parchment label — calm texture when scanning the page, a legible tag
     when scanning the column. A filled positive was the loudest thing in
     the kit and out-shouted the primary button; this one can't. */
  background: transparent;
  border-color: var(--rdr-color-parchment);
  color: var(--rdr-color-parchment);
}

.rdr-badge--tone-warning {
  background: var(--rdr-color-gilt-dim);
  color: var(--rdr-color-gilt);
}

.rdr-badge--tone-danger {
  background: var(--rdr-color-danger-dim);
  color: var(--rdr-color-danger);
}

.rdr-badge--tone-accent {
  background: var(--rdr-color-primary);
  color: var(--rdr-color-text);
}

/* ---- Sizes (box + type step together; padding stays on the space scale) ---- */
.rdr-badge--size-sm {
  min-height: var(--rdr-badge-height-sm);
  font-size: var(--rdr-font-size-xs);
  padding: 0 var(--rdr-space-2);
}

.rdr-badge--size-md {
  min-height: var(--rdr-badge-height-md);
  font-size: var(--rdr-font-size-sm);
  padding: 0 var(--rdr-space-3);
}

.rdr-badge--size-lg {
  min-height: var(--rdr-badge-height-lg);
  font-size: var(--rdr-font-size-md);
  padding: 0 var(--rdr-space-4);
}
</style>
