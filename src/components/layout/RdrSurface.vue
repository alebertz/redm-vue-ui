<template>
  <div ref="surfaceEl" class="rdr-surface" :class="surfaceClasses">
    <slot />
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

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
  /** Edge treatment. Sharp corners always; "torn" reuses the panel paper texture.
   * Torn needs height: its 14px-top + 20px-bottom bands dominate short strips,
   * so below ~120px prefer frame="hairline" (a dev warning says so). */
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

/* Dev-time torn-height guard. The 14px top + 20px bottom bands (≈34px)
   read as an edge on a tall panel but as smeared texture on a short
   strip — roughly ≥120px is where the edge reading wins. This warns
   instead of blocking: short torn surfaces are legal, just usually wrong. */
const surfaceEl = ref(null)
if (import.meta.env.DEV) {
  let warned = false
  let ro = null
  const checkTornHeight = () => {
    if (warned || props.frame !== 'torn' || !surfaceEl.value) return
    if (surfaceEl.value.offsetHeight < 120) {
      warned = true
      // eslint-disable-next-line no-console
      console.warn(
        '[RdrSurface] frame="torn" on a surface shorter than ~120px: ' +
          'the 14px top + 20px bottom edge bands dominate and read as ' +
          'texture, not an edge. Prefer frame="hairline" for short strips.'
      )
    }
  }
  onMounted(() => {
    checkTornHeight()
    if (typeof ResizeObserver !== 'undefined' && surfaceEl.value) {
      ro = new ResizeObserver(checkTornHeight)
      ro.observe(surfaceEl.value)
    }
  })
  onBeforeUnmount(() => {
    if (ro) ro.disconnect()
  })
}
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

/* ---- Tones decide the FILL only: flat background colours, never a
   border-image. Edge art belongs exclusively to `frame` — a tone that
   paints its own nine-sliced border fights whatever frame is set and
   produces two frames at once (e.g. red grunge bands plus a hairline
   ring). Flat fills stay clean at any surface size. ---- */
/* Fill only. `frame` owns every border; see the header comment.
   The box texture supplies this tone's fill, exactly as cards did before the
   tone/frame split — its interior carries the mottled finish. It is a
   background image, not a border-image, so the frame stays in charge of the
   edge. Never replace it with a synthetic grain tile: the real asset is the
   reference. */
.rdr-surface--tone-default {
  /* The base MUST be the lighter surface tone, not the texture's own colour:
     box.png's interior is rgb(23) with alpha varying 153-255, so compositing
     it over rgb(38) is what produces the mottling. Put rgb(23) underneath and
     the transparency has nothing to reveal — the card goes flat. */
  background-color: var(--rdr-color-surface);
  background-image: var(--rdr-texture-box);
  background-size: 100% 100%;
  background-repeat: no-repeat;
}

.rdr-surface--tone-raised {
  background-color: var(--rdr-color-surface);
}

.rdr-surface--tone-sunken {
  background-color: var(--rdr-color-background);
}

.rdr-surface--tone-red {
  background-color: var(--rdr-color-surface-red);
}

/* ---- Frames decide the BORDER only. Tones never paint edges, so what
   you see here is the single, complete edge treatment. ---- */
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
     the frame never flattens, the content never touches it.
     Minimum height guidance: the edge bands are 14px top + 20px bottom
     (34px total). Below roughly 120px of height the bands stop reading as
     an edge and start reading as texture — use frame="hairline" for short
     strips. A dev-time warning fires when a torn surface renders shorter. */
  padding-top: max(var(--rdr-surface-pad), var(--rdr-torn-inset-top));
  padding-right: max(var(--rdr-surface-pad), var(--rdr-torn-inset-right));
  padding-bottom: max(var(--rdr-surface-pad), var(--rdr-torn-inset-bottom));
  padding-left: max(var(--rdr-surface-pad), var(--rdr-torn-inset-left));
}

/* Red + torn: the frame still owns geometry (bg slices/widths from the
   rule above), the tone only selects the red VARIANT of the same art.
   Without this source swap the frame would paint black bg art over a red
   wash — a black hole with red edges. */
.rdr-surface--tone-red.rdr-surface--frame-torn {
  border-image-source: var(--rdr-texture-bg-red);
  background-color: var(--rdr-color-surface-red);
}

.rdr-surface--scrollable {
  overflow-y: auto;
}
</style>
