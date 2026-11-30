<template>
  <button 
    class="rdr-button" 
    :class="[
      `rdr-button--${variant}`,
      `rdr-button--size-${size}`,
      { 'rdr-button--active': active, 'rdr-button--block': block, 'rdr-button--with-icon': $slots.icon, 'rdr-button--icon-only': isIconOnly }
    ]"
    :type="type"
    :disabled="disabled"
    :aria-label="isIconOnly ? label : undefined"
  >
    <span v-if="$slots.icon" class="rdr-button__icon">
      <slot name="icon" />
    </span>
    <span v-if="!isIconOnly" class="rdr-button__label"><slot></slot></span>
  </button>
</template>

<script setup>
import { computed, provide, useSlots, watch } from 'vue'

const props = defineProps({
  type: {
    type: String,
    default: 'button'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  active: {
    type: Boolean,
    default: false
  },
  variant: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'subtle', 'solid'].includes(value)
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value)
  },
  block: {
    type: Boolean,
    default: false
  },
  /**
   * Square icon-only rendering (row actions, toolbars). The square shape
   * applies ONLY when `label` is non-empty — icon-only without an
   * accessible name is impossible by construction (see isIconOnly), and a
   * dev warning fires if you try.
   */
  iconOnly: {
    type: Boolean,
    default: false
  },
  /**
   * Accessible name. REQUIRED with icon-only (becomes aria-label); ignored
   * as visible text — the default slot never renders in icon-only mode.
   */
  label: {
    type: String,
    default: ''
  }
})

/** The square rendering is gated on the accessible name existing. */
const isIconOnly = computed(() => props.iconOnly && !!props.label)

if (import.meta.env.DEV) {
  const slots = useSlots()
  watch(
    () => [props.iconOnly, props.label, !!slots.default],
    ([io, l, hasText]) => {
      if (io && !l) {
        // eslint-disable-next-line no-console
        console.error(
          '[RdrButton] iconOnly requires a non-empty `label` prop for the accessible name. ' +
            'Rendering the standard layout instead — a nameless icon-only button is not allowed.'
        )
      }
      if (io && l && hasText) {
        // eslint-disable-next-line no-console
        console.warn(
          '[RdrButton] iconOnly suppresses the default slot: label text is hidden, `label` is the name.'
        )
      }
    },
    { immediate: true }
  )
}

/**
 * Icon-size contract: RdrIcon inside the icon slot renders at 14/16/18
 * for sm/md/lg (see RdrIcon). The tier wins over an explicit size —
 * authors only pick the glyph, never its px. The hero variant ignores
 * size, so it provides no tier and RdrIcon falls back to its own size.
 */
provide('rdrButtonSize', computed(() => (props.variant === 'default' ? null : props.size)))
</script>

<style scoped>
/* ---- Fixed layout: icon pinned left, label dead-centered ---- */
.rdr-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: auto;
  transition: all var(--rdr-transition-fast);
}

/* Opt-in full-width (the old default). Layout spacing comes from gap, not margins. */
.rdr-button--block {
  width: 100%;
}

.rdr-button:disabled {
  cursor: not-allowed;
}

/* The icon is pulled out of flow and pinned to the left padding edge.
   `left` is driven by --rdr-button-icon-left, which mirrors the horizontal
   padding of each size (see the size/variant rules below). */
.rdr-button__icon {
  position: absolute;
  left: var(--rdr-button-icon-left, var(--rdr-space-3));
  top: 50%;
  transform: translateY(-50%);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

/* The label is the only in-flow flex child, so the button's
   justify-content/align-items center it across the full width. */
.rdr-button__label {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
}

/* Size icon slot content off the button font-size, so lucide svg, png,
   and inline svg all render identically and scale with sm/md/lg. */
.rdr-button__icon :deep(img),
.rdr-button__icon :deep(svg) {
  width: 1em;
  height: 1em;
  display: block;
}

/* ---- Default: heavy textured variant (unchanged) ---- */
.rdr-button--default {
  --rdr-button-icon-left: var(--rdr-space-6);
  border: var(--rdr-border-hairline) solid transparent;
  border-image: var(--rdr-texture-box) var(--rdr-slice-box) fill / var(--rdr-frame-box) stretch;
  color: var(--rdr-color-text);
  font-family: var(--rdr-font-decorative);
  font-size: var(--rdr-font-size-xl); /* pinned: the hero button keeps its 24px voice */
  height: calc(var(--rdr-space-16) + var(--rdr-space-4)); /* 80px hero slab */
  padding: 0 var(--rdr-space-6);
}

.rdr-button--default.rdr-button--with-icon {
  /* Hero ignores size: RdrIcon falls back to its own size (18 default). */
  padding-left: calc(var(--rdr-space-6) + var(--rdr-icon-18) + var(--rdr-space-2));
}

.rdr-button--default:hover:not(:disabled) {
  /* No `fill` on purpose: these longhands replace the rest-state shorthand,
     and the slice longhand carries no fill keyword — so the middle slice
     stays transparent and this oxblood background shows through it. The
     red grunge frame then melts into an oxblood plate (warm-up, not a
     ring): frame and interior agree instead of stepping red-to-black. */
  border-image-source: var(--rdr-texture-box-red);
  border-image-slice: var(--rdr-slice-box-red);
  border-image-width: var(--rdr-frame-box-red);
  background: var(--rdr-color-surface-red);
  color: var(--rdr-color-text);
}

.rdr-button--default.rdr-button--active {
  border-image-source: var(--rdr-texture-box-red);
  border-image-slice: var(--rdr-slice-box-red);
  border-image-width: var(--rdr-frame-box-red);
  background: var(--rdr-color-surface-red);
  color: var(--rdr-color-text);
}

.rdr-button--default:active:not(:disabled) {
  /* Pressed plate: same red frame, interior sinks one step below hover. */
  border-image-source: var(--rdr-texture-box-red);
  border-image-slice: var(--rdr-slice-box-red);
  border-image-width: var(--rdr-frame-box-red);
  background: var(--rdr-color-solid-pressed);
  transform: translateY(var(--rdr-border-hairline));
  color: var(--rdr-color-text);
}

/* ---- Subtle + solid: the inline family. Same frame, same structure,
    same label voice — they differ by FILL: subtle stays dark recessed,
    solid is deep aged oxblood, one family with the selected menu rows. ---- */
.rdr-button--subtle,
.rdr-button--solid {
  position: relative;
  isolation: isolate;
  box-sizing: border-box;
  border: var(--rdr-border-hairline) solid transparent;
  border-radius: 0;
  color: var(--rdr-color-text);
  font-family: var(--rdr-font-body);
  line-height: 1.2;
  /* RDR labels are letterspaced small caps — the shared tracking token
     is the single biggest lever against the plain-HTML look. Uppercase
     stays readable because button labels are short imperatives. */
  letter-spacing: var(--rdr-tracking-label);
  text-transform: uppercase;
  cursor: pointer;
}

.rdr-button--subtle {
  background: var(--rdr-color-surface);
  /* Faint inner top edge: the one concession that keeps sm rows from
     reading as a naked default-HTML outline. No ornament, no gradient —
     the flat secondary role is unchanged (solid keeps the raised fill). */
  box-shadow: inset 0 var(--rdr-border-hairline) 0 0 var(--rdr-color-border);
}

.rdr-button--solid {
  /* Deep oxblood primary. Same hue family as the selected menu row and
     the hero's hover plate — emphasis through tonal depth, never a
     bright slab. Stays far below danger brightness (see tokens). */
  background: var(--rdr-color-solid);
  color: var(--rdr-color-text);
}

.rdr-button--subtle::before,
.rdr-button--solid::before {
  content: "";
  position: absolute;
  inset: 0;
  border: var(--rdr-border-hairline) solid transparent;
  border-image: var(--rdr-border-image);
  /* Slice-30 art, control-scaled width (see --rdr-frame-control-*):
     one crisp rule per edge instead of overlapping 30px bands. */
  border-image-width: var(--rdr-frame-control-md);
  opacity: var(--rdr-border-image-opacity);
  pointer-events: none;
  z-index: 0;
  border-radius: 0;
}

.rdr-button--subtle.rdr-button--size-sm::before,
.rdr-button--solid.rdr-button--size-sm::before {
  border-image-width: var(--rdr-frame-control-sm);
}

.rdr-button--subtle.rdr-button--size-lg::before,
.rdr-button--solid.rdr-button--size-lg::before {
  border-image-width: var(--rdr-frame-control-lg);
}

.rdr-button--subtle .rdr-button__icon,
.rdr-button--solid .rdr-button__icon {
  z-index: 1;
}

.rdr-button--subtle .rdr-button__label,
.rdr-button--solid .rdr-button__label {
  position: relative;
  z-index: 1;
}

.rdr-button--subtle:hover:not(:disabled) {
  background: var(--rdr-color-surface-hover);
}

.rdr-button--solid:hover:not(:disabled) {
  /* Climb the solid ramp toward oxblood. A red-on-red hover would vanish;
     a lighter step of the same ramp reads as warming up. */
  background: var(--rdr-color-solid-hover);
  color: var(--rdr-color-text);
}

.rdr-button--subtle:active:not(:disabled),
.rdr-button--solid:active:not(:disabled) {
  background: var(--rdr-color-surface-pressed);
  transform: translateY(var(--rdr-border-hairline));
}

/* Pressed solid: one step below rest. Placed after the shared
   pressed rule so the solid ramp wins for solid only. */
.rdr-button--solid:active:not(:disabled) {
  background: var(--rdr-color-solid-pressed);
  color: var(--rdr-color-text);
}

.rdr-button--subtle.rdr-button--active,
.rdr-button--solid.rdr-button--active {
  background: var(--rdr-color-surface-red);
  border-color: var(--rdr-color-primary);
  color: var(--rdr-color-text);
}

/* Selected solid stays on its own ramp (hover step + primary edge) so
   engaged never reads dimmer than hover. */
.rdr-button--solid.rdr-button--active {
  background: var(--rdr-color-solid-hover);
}

/* Disabled: present but unavailable. The old opacity-dim read as
   missing/broken (~2:1). Instead the fill, frame and texture stay at FULL
   strength and only the label drops to muted — legible (≥4.5:1 on every
   fill) yet unmistakably inert together with not-allowed + no hover/active.
   Never darken the fill into the background: a ghost is not a control.
   Placed after the active rules so disabled always wins. */
.rdr-button--default:disabled,
.rdr-button--subtle:disabled,
.rdr-button--solid:disabled {
  color: var(--rdr-color-text-muted);
  cursor: not-allowed;
}

/* Sizes (shared by subtle + solid — the default variant keeps its fixed
   proportions and ignores `size`).
   --rdr-button-icon-left mirrors the horizontal padding of each size.
   Heights map onto the shared control scale; type onto the type scale. */
.rdr-button--subtle.rdr-button--size-sm,
.rdr-button--solid.rdr-button--size-sm {
  --rdr-button-icon-left: var(--rdr-space-3);
  font-size: var(--rdr-font-size-sm);
  min-height: var(--rdr-control-height-sm);
  padding: 0 var(--rdr-space-3);
}

/* Icon buttons reserve room for the pinned glyph so short labels never
   slide under it. Left pad = icon-left + glyph + one breathing gap;
   the label stays centered in what remains. Tiers mirror RdrIcon's
   enforced sm→14 / md→16 / lg→18 mapping. */
.rdr-button--subtle.rdr-button--with-icon.rdr-button--size-sm,
.rdr-button--solid.rdr-button--with-icon.rdr-button--size-sm {
  padding-left: calc(var(--rdr-space-3) + var(--rdr-icon-14) + var(--rdr-space-2));
}

.rdr-button--subtle.rdr-button--size-md,
.rdr-button--solid.rdr-button--size-md {
  --rdr-button-icon-left: var(--rdr-space-5);
  font-size: var(--rdr-font-size-md);
  min-height: var(--rdr-control-height-md);
  padding: 0 var(--rdr-space-5);
}

.rdr-button--subtle.rdr-button--with-icon.rdr-button--size-md,
.rdr-button--solid.rdr-button--with-icon.rdr-button--size-md {
  padding-left: calc(var(--rdr-space-5) + var(--rdr-icon-16) + var(--rdr-space-2));
}

.rdr-button--subtle.rdr-button--size-lg,
.rdr-button--solid.rdr-button--size-lg {
  --rdr-button-icon-left: var(--rdr-space-8);
  font-size: var(--rdr-font-size-lg);
  min-height: var(--rdr-control-height-lg);
  padding: 0 var(--rdr-space-8);
}

.rdr-button--subtle.rdr-button--with-icon.rdr-button--size-lg,
.rdr-button--solid.rdr-button--with-icon.rdr-button--size-lg {
  padding-left: calc(var(--rdr-space-8) + var(--rdr-icon-18) + var(--rdr-space-2));
}

/* Icon-only row actions: square hit area on the control scale, glyph dead
   centered (the pinned-left offset is unset). The square applies only with
   an accessible name (see isIconOnly) — without `label` this block never
   matches and the button keeps its standard layout. Placed after the
   with-icon rules so padding:0 wins the tie. */
.rdr-button--subtle.rdr-button--size-sm.rdr-button--icon-only,
.rdr-button--solid.rdr-button--size-sm.rdr-button--icon-only {
  width: var(--rdr-control-height-sm);
  min-height: var(--rdr-control-height-sm);
  padding: 0;
}

.rdr-button--subtle.rdr-button--size-md.rdr-button--icon-only,
.rdr-button--solid.rdr-button--size-md.rdr-button--icon-only {
  width: var(--rdr-control-height-md);
  min-height: var(--rdr-control-height-md);
  padding: 0;
}

.rdr-button--subtle.rdr-button--size-lg.rdr-button--icon-only,
.rdr-button--solid.rdr-button--size-lg.rdr-button--icon-only {
  width: var(--rdr-control-height-lg);
  min-height: var(--rdr-control-height-lg);
  padding: 0;
}

.rdr-button--subtle.rdr-button--icon-only .rdr-button__icon,
.rdr-button--solid.rdr-button--icon-only .rdr-button__icon,
.rdr-button--default.rdr-button--icon-only .rdr-button__icon {
  position: static;
  transform: none;
}

.rdr-button--default.rdr-button--icon-only {
  width: calc(var(--rdr-space-16) + var(--rdr-space-4));
  padding: 0;
}
</style>