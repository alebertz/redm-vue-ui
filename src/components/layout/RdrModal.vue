<template>
  <Teleport to="body">
    <Transition name="zoom-in">
      <div v-if="modelValue" class="rdr-modal-container" @click.self="handleClose">
        <div class="rdr-modal" :class="modalClasses" :style="modalStyle">
          <button 
            v-if="closable" 
            class="rdr-modal__close"
            @click="handleClose"
          >
            <img src="../../assets/textures/cross.png" alt="Close">
          </button>
          <slot></slot>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  width: {
    type: String,
    default: '50%'
  },
  height: {
    type: String,
    default: '50%'
  },
  /**
   * Sanctioned sizing. sm/md/lg map to max-width tokens.
   * Explicit `width`/`height` props still win when set (escape hatch for
   * existing consumers) — leave them at their defaults to use `size`.
   */
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value)
  },
  closable: {
    type: Boolean,
    default: true
  },
  closeOnOverlay: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['update:modelValue'])

const WIDTH_DEFAULT = '50%'
const HEIGHT_DEFAULT = '50%'

const modalStyle = computed(() => {
  // Escape hatch: an explicitly passed width/height wins over `size`.
  const style = {}
  if (props.width !== WIDTH_DEFAULT) style.width = props.width
  if (props.height !== HEIGHT_DEFAULT) style.height = props.height
  return style
})

const modalClasses = computed(() => `rdr-modal--size-${props.size}`)

function handleClose() {
  if (props.closeOnOverlay) {
    emit('update:modelValue', false)
  }
}
</script>

<style scoped>
/* Zoom animation for modal */
.zoom-in-enter-active,
.zoom-in-leave-active {
  transition: all 0.15s ease-out;
}

.zoom-in-enter-from,
.zoom-in-leave-to {
  opacity: 0;
  transform: scale(0.8);
}

.rdr-modal-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.rdr-modal {
  border: var(--rdr-border-hairline) solid transparent;
  border-image: var(--rdr-texture-bg) var(--rdr-slice-bg) fill / var(--rdr-frame-bg) stretch;
  padding: var(--rdr-spacing-xl);
  position: relative;
  max-width: calc(100vw - var(--rdr-space-8));
  max-height: calc(100vh - var(--rdr-space-8));
  overflow-y: auto;
}

/* Closed size vocabulary (explicit width/height props override via inline style). */
.rdr-modal--size-sm { width: var(--rdr-modal-width-sm); }
.rdr-modal--size-md { width: var(--rdr-modal-width-md); }
.rdr-modal--size-lg { width: var(--rdr-modal-width-lg); }

.rdr-modal__close {
  position: absolute;
  top: var(--rdr-spacing-lg);
  right: var(--rdr-space-8);
  width: var(--rdr-space-10);
  height: var(--rdr-space-10);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--rdr-transition-fast);
  z-index: 10;
  padding: var(--rdr-space-2);
}

.rdr-modal__close img {
  width: 100%;
  height: 100%;
}

.rdr-modal__close:hover {
  transform: scale(1.2);
}
</style>
