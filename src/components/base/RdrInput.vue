<template>
  <div class="rdr-input__wrap">
    <input
      :id="id || undefined"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :aria-invalid="invalid || undefined"
      class="rdr-input"
      :class="[`rdr-input--size-${size}`, { 'rdr-input--invalid': invalid }]"
      @input="$emit('update:modelValue', $event.target.value)"
    />
  </div>
</template>

<script setup>
defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  type: {
    type: String,
    default: 'text'
  },
  placeholder: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  id: {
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

defineEmits(['update:modelValue'])
</script>

<style scoped>
.rdr-input__wrap {
  position: relative;
  display: block;
  width: 100%;
  isolation: isolate;
  border-radius: 0;
}

.rdr-input__wrap::before {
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

.rdr-input {
  position: relative;
  z-index: 1;
  box-sizing: border-box;
  background: var(--rdr-color-background);
  border: var(--rdr-border-hairline) solid transparent;
  border-radius: 0;
  font-family: var(--rdr-font-body);
  font-size: var(--rdr-font-size-md);
  line-height: var(--rdr-line-height-md);
  padding: 0 var(--rdr-space-3);
  min-height: var(--rdr-control-height-md);
  width: 100%;
  display: block;
  color: var(--rdr-color-text);
  transition: all var(--rdr-transition-fast);
}

.rdr-input--size-sm {
  font-size: var(--rdr-font-size-sm);
  line-height: var(--rdr-line-height-sm);
  min-height: var(--rdr-control-height-sm);
  padding: 0 var(--rdr-space-2);
}

.rdr-input--size-lg {
  font-size: var(--rdr-font-size-lg);
  line-height: var(--rdr-line-height-lg);
  min-height: var(--rdr-control-height-lg);
  padding: 0 var(--rdr-space-4);
}

.rdr-input--invalid {
  box-shadow: 0 0 0 var(--rdr-border-hairline) var(--rdr-color-danger);
}

.rdr-input::placeholder {
  color: var(--rdr-color-text-muted);
}

.rdr-input:focus {
  background: rgba(33, 33, 33, 0.5);
  outline: none;
}

.rdr-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
