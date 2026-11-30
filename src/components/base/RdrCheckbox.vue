<template>
  <label class="rdr-checkbox" :class="[`rdr-checkbox--size-${size}`, { 'rdr-checkbox--invalid': invalid }]">
    <input
      type="checkbox"
      :checked="modelValue"
      :disabled="disabled"
      :aria-invalid="invalid || undefined"
      class="rdr-checkbox__input"
      @change="$emit('update:modelValue', $event.target.checked)"
    />
    <span class="rdr-checkbox__box">
      <img 
        v-if="modelValue" 
        src="../../assets/textures/tick.png" 
        alt="check" 
        class="rdr-checkbox__tick"
      />
    </span>
    <span v-if="$slots.default" class="rdr-checkbox__label">
      <slot></slot>
    </span>
  </label>
</template>

<script setup>
defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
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

defineEmits(['update:modelValue'])
</script>

<style scoped>
.rdr-checkbox {
  display: inline-flex;
  align-items: center;
  gap: var(--rdr-spacing-sm);
  cursor: pointer;
  user-select: none;
}

.rdr-checkbox__input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.rdr-checkbox__box {
  position: relative;
  width: var(--rdr-space-6);
  height: var(--rdr-space-6);
  border: var(--rdr-border-thick) solid var(--rdr-color-text);
  background: transparent;
  transition: all var(--rdr-transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.rdr-checkbox--size-sm .rdr-checkbox__box {
  width: var(--rdr-space-4);
  height: var(--rdr-space-4);
}

.rdr-checkbox--size-lg .rdr-checkbox__box {
  width: var(--rdr-space-8);
  height: var(--rdr-space-8);
}

.rdr-checkbox--invalid .rdr-checkbox__box {
  border-color: var(--rdr-color-danger);
  box-shadow: 0 0 0 var(--rdr-border-hairline) var(--rdr-color-danger);
}

.rdr-checkbox__tick {
  width: 75%;
  height: 75%;
  object-fit: contain;
}

.rdr-checkbox__label {
  color: var(--rdr-color-text);
  font-family: var(--rdr-font-body);
  font-size: var(--rdr-font-size-md);
  line-height: var(--rdr-line-height-md);
}

.rdr-checkbox--size-sm .rdr-checkbox__label {
  font-size: var(--rdr-font-size-sm);
  line-height: var(--rdr-line-height-sm);
}

.rdr-checkbox--size-lg .rdr-checkbox__label {
  font-size: var(--rdr-font-size-lg);
  line-height: var(--rdr-line-height-lg);
}

.rdr-checkbox:hover .rdr-checkbox__box {
  border-color: var(--rdr-color-primary);
}

.rdr-checkbox__input:disabled ~ .rdr-checkbox__box {
  opacity: 0.5;
  cursor: not-allowed;
}

.rdr-checkbox__input:disabled ~ .rdr-checkbox__label {
  opacity: 0.5;
  cursor: not-allowed;
}

.rdr-checkbox:has(.rdr-checkbox__input:disabled) {
  cursor: not-allowed;
}
</style>
