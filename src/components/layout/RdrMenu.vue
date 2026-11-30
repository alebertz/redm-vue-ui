<template>
  <div
    ref="root"
    class="rdr-menu"
    role="menu"
    :aria-label="label || null"
    @keydown="onKeydown"
  >
    <slot />
  </div>
</template>

<script setup>
import { ref, provide, onMounted } from 'vue'

/**
 * RdrMenu — vertical navigation list, unmistakably RDR2.
 *
 * A continuous list with hairline separators (never boxed buttons, never
 * gaps). Only the selected row is filled and carries the game's own
 * `selector.png` marker. Left-aligned rows; arrow-key navigation with
 * roving tabindex; `role="menu"` / `role="menuitem"`.
 *
 * Selection state is owned by the parent: pass `selected` per RdrMenuItem
 * and listen for its `select` event. There is deliberately NO gap prop —
 * continuity is the design.
 */
const props = defineProps({
  /** Accessible name for the menu (aria-label). */
  label: {
    type: String,
    default: ''
  }
})

const root = ref(null)
const currentUid = ref(null)
const items = ref([])

function enabledItems() {
  return items.value.filter((i) => !i.disabled && i.el?.isConnected)
}

function setCurrent(uid) {
  currentUid.value = uid
}

function register(item) {
  items.value.push(item)
  // First registration wins the single tab stop.
  if (currentUid.value === null) {
    const first = enabledItems()[0]
    if (first) currentUid.value = first.uid
  }
  checkFamilies()
}

function unregister(uid) {
  items.value = items.value.filter((i) => i.uid !== uid)
  if (currentUid.value === uid) currentUid.value = null
}

function focusItem(item) {
  setCurrent(item.uid)
  item.el?.focus()
}

function onKeydown(event) {
  const order = enabledItems()
  if (!order.length) return
  const active = document.activeElement
  const at = order.findIndex((i) => i.el === active)
  let next = -1
  if (event.key === 'ArrowDown') next = at < 0 ? 0 : (at + 1) % order.length
  else if (event.key === 'ArrowUp')
    next = at < 0 ? order.length - 1 : (at - 1 + order.length) % order.length
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = order.length - 1
  else return
  event.preventDefault()
  focusItem(order[next])
}

onMounted(checkFamilies)

/**
 * Hard family rule, enforced: badge icons (coin-discs = content you own)
 * and silhouette icons (naked shapes = places to go) must never share one
 * menu. Chrome icons pair with silhouettes and are exempt.
 */
function checkFamilies() {
  if (!import.meta.env.DEV) return
  const seen = new Set(
    items.value.map((i) => i.family).filter((f) => f === 'badge' || f === 'silhouette')
  )
  if (seen.size > 1) {
    // eslint-disable-next-line no-console
    console.warn(
      '[RdrMenu] mixed icon families in one menu: badges (coin-discs) and ' +
        'silhouettes must never share a list. Badges are content/categories; ' +
        'silhouettes are affordances. Pick one family for this menu.'
    )
  }
}

provide('rdrMenu', { currentUid, setCurrent, register, unregister })
</script>

<style scoped>
.rdr-menu {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
}
</style>
