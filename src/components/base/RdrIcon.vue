<template>
  <!-- Content (raster sprite) -->
  <span
    v-if="variant === 'content' && isKnownContent"
    class="rdr-icon rdr-icon--content"
    :class="`rdr-icon--${effectiveSize}`"
    :style="boxStyle"
    :aria-hidden="decorative ? 'true' : null"
    :role="decorative ? null : 'img'"
    :aria-label="decorative ? null : label"
  />
  <!-- Chrome (stamped silhouette vector) -->
  <svg
    v-else-if="variant === 'chrome' && isKnownChrome"
    class="rdr-icon rdr-icon--chrome"
    :class="`rdr-icon--${effectiveSize}`"
    :style="boxStyle"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="none"
    fill-rule="evenodd"
    focusable="false"
    :aria-hidden="decorative ? 'true' : null"
    :role="decorative ? null : 'img'"
    :aria-label="decorative ? null : label"
    v-html="chromePaths[name]"
  />
  <!-- Unknown name: NEVER a silent blank. Visible engraved fallback + dev error. -->
  <span
    v-else
    class="rdr-icon rdr-icon--unknown"
    :class="`rdr-icon--${effectiveSize}`"
    :style="boxStyle"
    role="img"
    aria-label="Unknown icon"
  >?</span>
</template>

<script setup>
import { computed, inject } from 'vue'
import spriteUrl from '../../assets/icons/rdr-icons.png'
import {
  RDR_CONTENT_ICON_INDEX,
  RDR_CHROME_ICON_ORDER,
  RDR_SPRITE_GRID
} from '../../assets/icons/rdr-icons'

/**
 * RdrIcon — the single entry point for both icon sets.
 *
 * variant="content" — the 11 curated raster game icons (fixed-color
 *   art, drawn from the sprite sheet; fish|gold|documents|materials
 *   dropped as ambiguous). Fixed-color BY DESIGN: authentic game art
 *   cannot be recolored, so it ignores `color` / currentColor.
 *   Use for content & categories (inventory, ledger, section glyphs).
 *   LABEL RULE: always adjacent to a text label, never alone.
 * variant="chrome" — the 8 stamped-silhouette vector icons (search,
 *   settings, plus, minus, chevron-down, filter, lock, map-pin).
 *   currentColor, themable, drawn in the kit grammar: 24 grid, solid
 *   filled masses, sharp corners, evenodd punched holes. Use for
 *   interface controls and affordances.
 *
 * FAMILY RULE: badge icons (coin-discs) and silhouette icons (naked shapes)
 * must never be mixed inside one list or row group — see rdr-icons.js.
 * Sizes are a closed scale mapping onto control heights:
 * sm buttons → 14, md → 16, lg → 18. Inside RdrButton's icon slot the
 * button tier wins (enforced via injection); standalone, `size` applies.
 */
const props = defineProps({
  /** Which set to draw from. */
  variant: {
    type: String,
    default: 'content',
    validator: (v) => ['content', 'chrome'].includes(v)
  },
  /**
   * Closed enum. content: cash|weapons|ammo|animal|herbs|upgrades|
   * camp|horse|player_health|player_stamina|player_deadeye (curated core —
   * fish|gold|documents|materials were dropped as ambiguous at 24px).
   * chrome: search|settings|plus|minus|chevron-down|filter|lock|map-pin.
   */
  name: {
    type: String,
    required: true,
    validator: (v) =>
      v in RDR_CONTENT_ICON_INDEX || RDR_CHROME_ICON_ORDER.includes(v)
  },
  /** Closed glyph scale. Standalone default is 18 (lg control voice). */
  size: {
    type: [Number, String],
    default: 18,
    validator: (v) =>
      [14, 16, 18, 20, 24, '14', '16', '18', '20', '24'].includes(v)
  },
  /**
   * Accessible name. Absent (default) the icon is decorative
   * (aria-hidden). Present it becomes role="img" with this label.
   */
  label: {
    type: String,
    default: ''
  }
})

const BUTTON_ICON_SIZE = { sm: 14, md: 16, lg: 18 }
const buttonSize = inject('rdrButtonSize', null)

const isKnownContent = computed(() => props.name in RDR_CONTENT_ICON_INDEX)
const isKnownChrome = computed(() => RDR_CHROME_ICON_ORDER.includes(props.name))
const decorative = computed(() => !props.label)

/** Button tier wins inside RdrButton.icon; otherwise the size prop. */
const effectiveSize = computed(() => {
  if (buttonSize?.value && BUTTON_ICON_SIZE[buttonSize.value]) {
    return BUTTON_ICON_SIZE[buttonSize.value]
  }
  return Number(props.size)
})

const GRID = RDR_SPRITE_GRID

const boxStyle = computed(() => {
  const px = `${effectiveSize.value}px`
  const style = { width: px, height: px }
  if (props.variant === 'content' && isKnownContent.value) {
    const i = RDR_CONTENT_ICON_INDEX[props.name]
    const col = i % GRID.columns
    const row = Math.floor(i / GRID.columns)
    style.backgroundImage = `url(${spriteUrl})`
    // Scale the whole sheet down to the glyph box so cells stay crisp.
    style.backgroundSize = `${GRID.columns * 100}% ${GRID.rows * 100}%`
    style.backgroundPosition = `${(col / (GRID.columns - 1)) * 100}% ${
      (row / (GRID.rows - 1)) * 100
    }%`
    style.backgroundRepeat = 'no-repeat'
  }
  return style
})

if (import.meta.env.DEV) {
  const ok =
    (props.variant === 'content' && props.name in RDR_CONTENT_ICON_INDEX) ||
    (props.variant === 'chrome' && RDR_CHROME_ICON_ORDER.includes(props.name))
  if (!ok) {
    // eslint-disable-next-line no-console
    console.error(
      `[RdrIcon] unknown name "${props.name}" for variant="${props.variant}". ` +
        `Use one of the closed enum values — rendering a fallback, not a blank.`
    )
  }
}

/**
 * Stamped-silhouette grammar, shared by all eight: 24×24 viewBox,
 * fill="currentColor", no stroke, sharp corners, evenodd holes.
 * Solid masses ~3px band weight — matched to the game silhouettes'
 * ink weight — so chrome and silhouette glyphs share a menu row
 * without one shouting. Minimum nodes; each must survive at 14px.
 */
const chromePaths = {
  // Magnifier: solid ring (evenodd hole) + diagonal handle bar.
  search:
    '<path d="M10 3a7 7 0 1 0 .001 0Z M10 6a4 4 0 1 1-.001 0Z"/>' +
    '<path d="M15.1 12.9 20.1 17.9 17.9 20.1 12.9 15.1Z"/>',
  // Gear: solid disc, 8 real teeth, punched hub (evenodd hole).
  settings:
    '<path d="M12 5.5a6.5 6.5 0 1 0 .001 0Z M12 9.4a2.6 2.6 0 1 1-.001 0Z"/>' +
    '<path d="M10.5 3.1h3v2.9h-3Z"/>' +
    '<path d="M10.5 3.1h3v2.9h-3Z" transform="rotate(45 12 12)"/>' +
    '<path d="M10.5 3.1h3v2.9h-3Z" transform="rotate(90 12 12)"/>' +
    '<path d="M10.5 3.1h3v2.9h-3Z" transform="rotate(135 12 12)"/>' +
    '<path d="M10.5 3.1h3v2.9h-3Z" transform="rotate(180 12 12)"/>' +
    '<path d="M10.5 3.1h3v2.9h-3Z" transform="rotate(225 12 12)"/>' +
    '<path d="M10.5 3.1h3v2.9h-3Z" transform="rotate(270 12 12)"/>' +
    '<path d="M10.5 3.1h3v2.9h-3Z" transform="rotate(315 12 12)"/>',
  // Chunky cross: two 3-wide bars.
  plus: '<path d="M10.5 5h3v5.5H19v3h-5.5V19h-3v-5.5H5v-3h5.5Z"/>',
  // Single 14×3 slab.
  minus: '<path d="M5 10.5h14v3H5Z"/>',
  // 3.5-thick obtuse chevron band, point at the baseline.
  'chevron-down': '<path d="M5 9l7 7 7-7v3.5l-7 7-7-7Z"/>',
  // Chunky funnel: full-bleed mouth, 6-wide stem, slab foot. No stem-and-bowl.
  filter: '<path d="M3 4h18v3l-6 5v5h2v3H7v-3h2v-5L3 7Z"/>',
  // Square-haspled padlock: U-band + slab body + keyhole notch.
  lock:
    '<path d="M8.5 11V5.5h7V11h-2.5V8H11v3Z"/>' +
    '<path d="M6.5 10.5h11V20h-11Z"/>' +
    '<path d="M11.2 13.5h1.6V16h-1.6Z"/>',
  // Solid teardrop. No inner dot — the dot vanished at 14px; the mass alone reads.
  'map-pin':
    '<path d="M12 21.5S5.5 14.8 5.5 10.5a6.5 6.5 0 0 1 13 0c0 4.3-6.5 11-6.5 11Z"/>'
}
</script>

<style scoped>
.rdr-icon {
  display: inline-block;
  flex-shrink: 0;
}

/* Glyph boxes are sized from the closed scale via inline custom
   properties (see boxStyle) — no glyph px lives in this stylesheet. */
.rdr-icon--content {
  background-color: transparent;
}

/* Unknown-name fallback: a visible engraved tile, never a blank. */
.rdr-icon--unknown {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--rdr-font-body);
  color: var(--rdr-color-danger);
  box-shadow: inset 0 0 0 var(--rdr-border-hairline) var(--rdr-color-danger);
}
</style>
