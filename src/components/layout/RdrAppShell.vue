<template>
  <div class="rdr-app-shell" :class="shellClasses">
    <header v-if="$slots.header" class="rdr-app-shell__header">
      <slot name="header" />
    </header>
    <div class="rdr-app-shell__body">
      <aside
        v-if="$slots.sidebar"
        class="rdr-app-shell__sidebar"
        :class="`rdr-app-shell__sidebar--${props.sidebarSide}`"
        aria-label="Sidebar"
      >
        <slot name="sidebar" />
      </aside>
      <main class="rdr-app-shell__main">
        <slot name="main" />
      </main>
    </div>
    <footer v-if="$slots.footer" class="rdr-app-shell__footer">
      <slot name="footer" />
    </footer>
  </div>
</template>

<script setup>
import { computed } from 'vue'

/** Screen skeleton for RedM scripts: header + sidebar + content + footer. All slots optional. */
const props = defineProps({
  /** Sidebar width preset. */
  'sidebar-width': {
    type: String,
    default: 'default',
    validator: (v) => ['narrow', 'default', 'wide'].includes(v)
  },
  /** Which side the sidebar docks on. */
  'sidebar-side': {
    type: String,
    default: 'left',
    validator: (v) => ['left', 'right'].includes(v)
  },
  /** Fill the viewport height. */
  fill: {
    type: Boolean,
    default: false
  }
})

/* Prop keys are declared kebab-case but Vue normalizes them to camelCase,
   so access must go through props.sidebarWidth / props.sidebarSide.
   Accessing props['sidebar-width'] yields undefined. Do not "simplify" this
   back to the kebab form — the sidebar presets stop applying silently. */
const shellClasses = computed(() => [
  `rdr-app-shell--sb-${props.sidebarWidth}`,
  `rdr-app-shell--sb-${props.sidebarSide}`,
  { 'rdr-app-shell--fill': props.fill }
])
</script>

<style scoped>
.rdr-app-shell {
  display: flex;
  flex-direction: column;
  min-width: 0;
  width: 100%;
  border: var(--rdr-border-hairline) solid transparent;
  border-image: var(--rdr-texture-bg) var(--rdr-slice-bg) fill / var(--rdr-frame-bg) stretch;
  background-color: var(--rdr-color-surface);
  color: var(--rdr-color-text);
}

.rdr-app-shell--fill {
  min-height: 100vh;
}

.rdr-app-shell__header,
.rdr-app-shell__footer {
  flex-shrink: 0;
}

.rdr-app-shell__header {
  /* Sides clear the torn frame (22px art + air); top keeps the rhythm step. */
  padding: var(--rdr-torn-inset-top) var(--rdr-torn-inset-right) var(--rdr-space-4);
}

.rdr-app-shell__footer {
  padding: var(--rdr-space-3) var(--rdr-torn-inset-right) var(--rdr-torn-inset-bottom);
}

.rdr-app-shell__body {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  gap: var(--rdr-space-4);
  /* The shell backdrop is the torn nine-slice: content insets clear the
     ragged edge on every side instead of sliding under it. */
  padding: 0 var(--rdr-torn-inset-right) var(--rdr-torn-inset-bottom);
  min-height: 0;
  flex: 1;
}

.rdr-app-shell__sidebar {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: var(--rdr-space-2);
  min-width: 0;
}

.rdr-app-shell--sb-narrow .rdr-app-shell__sidebar { width: 180px; }
.rdr-app-shell--sb-default .rdr-app-shell__sidebar { width: 240px; }
.rdr-app-shell--sb-wide .rdr-app-shell__sidebar { width: 320px; }
.rdr-app-shell--sb-right .rdr-app-shell__body {
  flex-direction: row-reverse;
}

.rdr-app-shell__main {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--rdr-space-6);
  min-width: 0;
  min-height: 0;
}

/* Narrow screens: sidebar stacks above content. */
@media (max-width: 720px) {
  .rdr-app-shell__body,
  .rdr-app-shell--sb-right .rdr-app-shell__body {
    flex-direction: column;
  }

  .rdr-app-shell__sidebar {
    width: 100%;
  }

  .rdr-app-shell--sb-narrow .rdr-app-shell__sidebar,
  .rdr-app-shell--sb-default .rdr-app-shell__sidebar,
  .rdr-app-shell--sb-wide .rdr-app-shell__sidebar {
    width: 100%;
  }
}
</style>
