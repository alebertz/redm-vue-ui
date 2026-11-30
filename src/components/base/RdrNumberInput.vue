<template>
  <div class="rdr-number-input" :class="[`rdr-number-input--size-${size}`, { 'rdr-number-input--invalid': invalid }]">
    <button 
      class="rdr-number-input__button"
      @mousedown="startDecrement"
      @mouseup="stopChange"
      @mouseleave="stopChange"
      @touchstart="startDecrement"
      @touchend="stopChange"
      :disabled="modelValue <= min"
    >
      <img src="../../assets/textures/arrow_left.png" alt="Decrease">
    </button>
    
    <div class="rdr-number-input__wrap">
      <input
        :id="id || undefined"
        type="text"
        :value="displayValue"
        :aria-invalid="invalid || undefined"
        @input="handleInput"
        @blur="handleBlur"
        class="rdr-number-input__field"
        :placeholder="placeholder"
      />
    </div>
    
    <button 
      class="rdr-number-input__button"
      @mousedown="startIncrement"
      @mouseup="stopChange"
      @mouseleave="stopChange"
      @touchstart="startIncrement"
      @touchend="stopChange"
      :disabled="modelValue >= max"
    >
      <img src="../../assets/textures/arrow_right.png" alt="Increase">
    </button>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: Number,
    default: 0
  },
  min: {
    type: Number,
    default: -Infinity
  },
  max: {
    type: Number,
    default: Infinity
  },
  step: {
    type: Number,
    default: 1
  },
  id: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: ''
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value)
  },
  invalid: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue'])

const displayValue = computed(() => props.modelValue)

let changeInterval = null
let changeTimeout = null
let currentDelay = 500

function handleInput(event) {
  const value = parseFloat(event.target.value)
  if (!isNaN(value)) {
    updateValue(value)
  }
}

function handleBlur() {
  // Ensure value is within bounds on blur
  if (props.modelValue < props.min) {
    emit('update:modelValue', props.min)
  } else if (props.modelValue > props.max) {
    emit('update:modelValue', props.max)
  }
}

function updateValue(value) {
  // Clamp value between min and max
  const clampedValue = Math.max(props.min, Math.min(props.max, value))
  // Round to nearest step
  const steppedValue = Math.round(clampedValue / props.step) * props.step
  emit('update:modelValue', steppedValue)
}

function increment() {
  const newValue = Math.min(props.modelValue + props.step, props.max)
  emit('update:modelValue', newValue)
}

function decrement() {
  const newValue = Math.max(props.modelValue - props.step, props.min)
  emit('update:modelValue', newValue)
}

function startIncrement() {
  increment()
  currentDelay = 500
  
  changeTimeout = setTimeout(() => {
    changeInterval = setInterval(() => {
      increment()
      // Accelerate: reduce delay progressively
      if (currentDelay > 50) {
        currentDelay -= 50
        clearInterval(changeInterval)
        changeInterval = setInterval(() => {
          increment()
        }, currentDelay)
      }
    }, currentDelay)
  }, 300) // Initial delay before continuous change
}

function startDecrement() {
  decrement()
  currentDelay = 500
  
  changeTimeout = setTimeout(() => {
    changeInterval = setInterval(() => {
      decrement()
      // Accelerate: reduce delay progressively
      if (currentDelay > 50) {
        currentDelay -= 50
        clearInterval(changeInterval)
        changeInterval = setInterval(() => {
          decrement()
        }, currentDelay)
      }
    }, currentDelay)
  }, 300) // Initial delay before continuous change
}

function stopChange() {
  if (changeTimeout) {
    clearTimeout(changeTimeout)
    changeTimeout = null
  }
  if (changeInterval) {
    clearInterval(changeInterval)
    changeInterval = null
  }
  currentDelay = 500
}
</script>

<style scoped>
.rdr-number-input {
  display: flex;
  align-items: center;
  gap: var(--rdr-spacing-xs);
  width: 100%;
}

.rdr-number-input__wrap {
  flex: 1;
  position: relative;
  display: block;
  width: 100%;
  isolation: isolate;
  border-radius: 0;
}

.rdr-number-input__wrap::before {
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

.rdr-number-input__field {
  position: relative;
  z-index: 1;
  box-sizing: border-box;
  display: block;
  width: 100%;
  background: var(--rdr-color-background);
  border: var(--rdr-border-hairline) solid transparent;
  border-radius: 0;
  font-family: var(--rdr-font-body);
  font-size: var(--rdr-font-size-md);
  line-height: var(--rdr-line-height-md);
  padding: 0 var(--rdr-space-3);
  min-height: var(--rdr-control-height-md);
  color: var(--rdr-color-text);
  text-align: center;
  transition: all var(--rdr-transition-fast);
}

.rdr-number-input--size-sm .rdr-number-input__field {
  font-size: var(--rdr-font-size-sm);
  min-height: var(--rdr-control-height-sm);
  padding: 0 var(--rdr-space-2);
}

.rdr-number-input--size-lg .rdr-number-input__field {
  font-size: var(--rdr-font-size-lg);
  min-height: var(--rdr-control-height-lg);
  padding: 0 var(--rdr-space-4);
}

.rdr-number-input--invalid .rdr-number-input__field {
  box-shadow: 0 0 0 var(--rdr-border-hairline) var(--rdr-color-danger);
}

.rdr-number-input__field::placeholder {
  color: var(--rdr-color-text-muted);
}

.rdr-number-input__field:focus {
  background: rgba(33, 33, 33, 0.5);
  outline: none;
}

.rdr-number-input__button {
  background: none;
  /* Square stepper locked to the control scale: the box matches the field
     height tier so the two read as one control, and the glyph renders from
     the icon scale (14/16/18) so it relates to the field's own type instead
     of towering over its 1px frame. */
  width: var(--rdr-control-height-md);
  height: var(--rdr-control-height-md);
  padding: 0;
  transition: all var(--rdr-transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
  flex-shrink: 0;
}

.rdr-number-input--size-sm .rdr-number-input__button {
  width: var(--rdr-control-height-sm);
  height: var(--rdr-control-height-sm);
}

.rdr-number-input--size-lg .rdr-number-input__button {
  width: var(--rdr-control-height-lg);
  height: var(--rdr-control-height-lg);
}

.rdr-number-input__button img {
  width: var(--rdr-icon-16);
  height: var(--rdr-icon-16);
  object-fit: contain;
  opacity: 0.7;
  transition: all var(--rdr-transition-fast);
}

.rdr-number-input--size-sm .rdr-number-input__button img {
  width: var(--rdr-icon-14);
  height: var(--rdr-icon-14);
}

.rdr-number-input--size-lg .rdr-number-input__button img {
  width: var(--rdr-icon-18);
  height: var(--rdr-icon-18);
}

.rdr-number-input__button:hover:not(:disabled) img {
  opacity: 1;
  transform: scale(1.1);
}

.rdr-number-input__button:active:not(:disabled) {
  transform: scale(0.95);
}

.rdr-number-input__button:disabled img {
  opacity: 0.3;
}
</style>
