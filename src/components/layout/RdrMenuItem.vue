<template>
  <button
    ref="el"
    type="button"
    role="menuitem"
    class="rdr-menu-item"
    :class="{ 'rdr-menu-item--selected': selected }"
    :disabled="disabled"
    :aria-current="selected ? 'true' : null"
    :tabindex="tabIndex"
    @click="onActivate"
    @focus="onFocus"
  >
    <span
      class="rdr-menu-item__marker"
      aria-hidden="true"
    />
    <span v-if="$slots.icon || icon" class="rdr-menu-item__icon">
      <slot name="icon">
        <RdrIcon :variant="iconVariant" :name="icon" :size="18" />
      </slot>
    </span>
    <span class="rdr-menu-item__label">
      <slot>{{ label }}</slot>
    </span>
    <span v-if="$slots.value || value" class="rdr-menu-item__value">
      <slot name="value">{{ value }}</slot>
    </span>
  </button>
</template>

<script setup>
import { ref, computed, inject, onMounted, onBeforeUnmount } from 'vue'
import RdrIcon from '../base/RdrIcon.vue'
import { RDR_CONTENT_ICON_FAMILY } from '../../assets/icons/rdr-icons'

/**
 * RdrMenuItem — one row of an RdrMenu. Left-aligned (icon, label,
 * right-side value), ~40px hit target, hairline separators, fill +
 * selector.png marker only on the selected row.
 */
const props = defineProps({
  /** Row label (or fill the default slot). */
  label: {
    type: String,
    default: ''
  },
  /** RdrIcon name for the leading glyph. Must honour the family rule. */
  icon: {
    type: String,
    default: ''
  },
  /** Which icon set the `icon` name comes from. */
  iconVariant: {
    type: String,
    default: 'content',
    validator: (v) => ['content', 'chrome'].includes(v)
  },
  /** Right-aligned secondary content: count, value, shortcut. */
  value: {
    type: String,
    default: ''
  },
  /** Selected rows get the fill + selector marker. Owned by the parent. */
  selected: {
    type: Boolean,
    default: false
  },
  /** Disabled rows are skipped by arrow-key navigation. */
  disabled: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['select', 'click'])

const menu = inject('rdrMenu', null)
if (import.meta.env.DEV && !menu) {
  // eslint-disable-next-line no-console
  console.warn('[RdrMenuItem] must be used inside an RdrMenu.')
}

const el = ref(null)
const uid = Symbol('menuitem')

const family = computed(() => {
  if (props.iconVariant === 'chrome' || !props.icon) return 'none'
  return RDR_CONTENT_ICON_FAMILY[props.icon] ?? 'none'
})

/** Roving tabindex: exactly one tab stop per menu. */
const tabIndex = computed(() => {
  if (!menu || props.disabled) return -1
  return menu.currentUid.value === uid ? 0 : -1
})

function onFocus() {
  menu?.setCurrent(uid)
}

function onActivate(event) {
  if (props.disabled) return
  menu?.setCurrent(uid)
  emit('select', event)
  emit('click', event)
}

onMounted(() => {
  menu?.register({ uid, el, disabled: props.disabled, family: family.value })
})

onBeforeUnmount(() => {
  menu?.unregister(uid)
})
</script>

<style scoped>
.rdr-menu-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--rdr-space-3);
  width: 100%;
  min-height: var(--rdr-space-10);
  padding: var(--rdr-space-2) var(--rdr-space-4);
  padding-left: var(--rdr-space-6);
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--rdr-color-text);
  font-family: var(--rdr-font-body);
  font-size: var(--rdr-font-size-md);
  line-height: var(--rdr-line-height-md);
  text-align: left;
  cursor: pointer;
  transition: background-color var(--rdr-transition-fast),
    color var(--rdr-transition-fast);
}

/* Continuous list: hairlines BETWEEN rows, never boxes around them. */
.rdr-menu-item + .rdr-menu-item {
  border-top: var(--rdr-border-hairline) solid var(--rdr-color-border);
}

.rdr-menu-item:hover:not(:disabled) {
  background-color: var(--rdr-color-surface-hover);
}

.rdr-menu-item:focus-visible {
  outline: var(--rdr-border-hairline) solid var(--rdr-color-text-muted);
  outline-offset: calc(var(--rdr-border-hairline) * -1);
}

.rdr-menu-item:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.rdr-menu-item--selected {
  background-color: var(--rdr-color-surface-red);
}

.rdr-menu-item--selected:hover:not(:disabled) {
  background-color: var(--rdr-color-surface-red);
}

/* The game's own selector marker: reserved gutter, visible on selection.
   Parked at space-1 so the bar's right edge clears the glyph box. */
.rdr-menu-item__marker {
  position: absolute;
  left: var(--rdr-space-1);
  top: 50%;
  transform: translateY(-50%);
  height: var(--rdr-space-8);
  aspect-ratio: 83 / 228;
  background-image: var(--rdr-texture-selector);
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  opacity: 0;
  transition: opacity var(--rdr-transition-fast);
  pointer-events: none;
}

.rdr-menu-item--selected .rdr-menu-item__marker {
  opacity: 1;
}

.rdr-menu-item__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--rdr-color-text-muted);
}

.rdr-menu-item--selected .rdr-menu-item__icon {
  color: var(--rdr-color-text);
}

.rdr-menu-item__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.rdr-menu-item__value {
  flex-shrink: 0;
  font-size: var(--rdr-font-size-sm);
  line-height: var(--rdr-line-height-sm);
  letter-spacing: var(--rdr-tracking-label);
  text-transform: uppercase;
  color: var(--rdr-color-text-muted);
}

.rdr-menu-item--selected .rdr-menu-item__value {
  color: var(--rdr-color-text);
}
</style>
