<template>
  <div class="rdr-textarea__wrap">
    <textarea
      :id="id || undefined"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :rows="rows"
      :aria-invalid="invalid || undefined"
      class="rdr-textarea"
      :class="[`rdr-textarea--size-${size}`, { 'rdr-textarea--invalid': invalid }]"
      @input="$emit('update:modelValue', $event.target.value)"
    ></textarea>
  </div>
</template>

<script setup>
defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  rows: {
    type: Number,
    default: 5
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
.rdr-textarea__wrap {
  position: relative;
  display: block;
  width: 100%;
  isolation: isolate;
  border-radius: 0;
}

.rdr-textarea__wrap::before {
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

.rdr-textarea {
  position: relative;
  z-index: 1;
  box-sizing: border-box;
  background: var(--rdr-color-background);
  border: var(--rdr-border-hairline) solid transparent;
  border-radius: 0;
  font-family: var(--rdr-font-body);
  font-size: var(--rdr-font-size-md);
  line-height: var(--rdr-line-height-md);
  padding: var(--rdr-space-2) var(--rdr-space-3);
  resize: none;
  width: 100%;
  display: block;
  color: var(--rdr-color-text);
  transition: all var(--rdr-transition-fast);
}

.rdr-textarea--size-sm {
  font-size: var(--rdr-font-size-sm);
  line-height: var(--rdr-line-height-sm);
  padding: var(--rdr-space-1) var(--rdr-space-2);
}

.rdr-textarea--size-lg {
  font-size: var(--rdr-font-size-lg);
  line-height: var(--rdr-line-height-lg);
  padding: var(--rdr-space-3) var(--rdr-space-4);
}

.rdr-textarea--invalid {
  box-shadow: 0 0 0 var(--rdr-border-hairline) var(--rdr-color-danger);
}

.rdr-textarea::placeholder {
  color: var(--rdr-color-text-muted);
}

.rdr-textarea:focus {
  background: rgba(33, 33, 33, 0.5);
  outline: none;
}

.rdr-textarea:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
