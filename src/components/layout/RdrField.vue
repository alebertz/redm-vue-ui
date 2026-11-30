<template>
  <div
    class="rdr-field"
    :class="[
      `rdr-field--size-${size}`,
      { 'rdr-field--error': hasError, 'rdr-field--required': required }
    ]"
    :style="{ '--rdr-field-error': hasError ? 1 : 0 }"
  >
    <label v-if="label" class="rdr-field__label" :for="fieldId">
      {{ label }}
      <span v-if="required" class="rdr-field__asterisk" aria-hidden="true">*</span>
    </label>
    <div class="rdr-field__control">
      <slot />
      <span v-if="$slots.prefix" class="rdr-field__prefix"><slot name="prefix" /></span>
      <span v-if="$slots.suffix" class="rdr-field__suffix"><slot name="suffix" /></span>
    </div>
    <p
      v-if="visibleMessage"
      :id="messageId"
      class="rdr-field__message"
      :class="{ 'rdr-field__message--error': hasError }"
      role="status"
    >
      {{ visibleMessage }}
    </p>
    <!-- Screen-reader wiring for the wrapped control -->
    <span :id="describedById" class="rdr-field__sr-only">{{ srDescription }}</span>
  </div>
</template>

<script setup>
import { computed, useId } from 'vue'

/**
 * Form field wrapper. Renders label → control → hint-or-error (error wins).
 * Sets --rdr-field-error on itself and paints error visuals onto wrapped
 * RdrInput / RdrTextarea / RdrDropdown / RdrCheckbox / RdrNumberInput via
 * :deep() selectors below. Wire `for` + input id for accessible labelling.
 */
const props = defineProps({
  /** Label text rendered above the control. */
  label: {
    type: String,
    default: ''
  },
  /** Help copy rendered below the control. Hidden when error is set. */
  hint: {
    type: String,
    default: ''
  },
  /** Error copy rendered below the control. Wins over hint. */
  error: {
    type: String,
    default: ''
  },
  /** Shows the required asterisk. */
  required: {
    type: Boolean,
    default: false
  },
  /** Id of the wrapped control — enables real <label for>. */
  for: {
    type: String,
    default: ''
  },
  /** Control size echoed to copy rhythm. */
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md', 'lg'].includes(v)
  }
})

const uid = useId()
const fieldId = computed(() => props.for || `rdr-field-${uid}`)
const messageId = computed(() => `${fieldId.value}-message`)
const describedById = computed(() => `${fieldId.value}-desc`)
const hasError = computed(() => !!props.error)
const visibleMessage = computed(() => (props.error ? props.error : props.hint))
const srDescription = computed(() => {
  const bits = []
  if (props.required) bits.push('required')
  if (props.error) bits.push(`invalid: ${props.error}`)
  else if (props.hint) bits.push(props.hint)
  return bits.join('. ')
})
</script>

<style scoped>
.rdr-field {
  display: flex;
  flex-direction: column;
  gap: var(--rdr-space-2);
  min-width: 0;
}

.rdr-field__label {
  font-family: var(--rdr-font-body);
  font-size: var(--rdr-font-size-sm);
  line-height: var(--rdr-line-height-sm);
  letter-spacing: var(--rdr-tracking-label);
  text-transform: uppercase;
  color: var(--rdr-color-text-muted);
}

.rdr-field--error .rdr-field__label {
  color: var(--rdr-color-danger);
}

.rdr-field__asterisk {
  color: var(--rdr-color-primary);
}

.rdr-field__control {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.rdr-field__message {
  font-family: var(--rdr-font-body);
  font-size: var(--rdr-font-size-sm);
  line-height: var(--rdr-line-height-sm);
  color: var(--rdr-color-text-muted);
}

.rdr-field__message--error {
  color: var(--rdr-color-danger);
}

/* Error visuals land on the wrapped control: a red hairline ring that works
   on top of the engraved border-image frames (which ignore border-color). */
.rdr-field--error :deep(.rdr-input),
.rdr-field--error :deep(.rdr-textarea),
.rdr-field--error :deep(.rdr-dropdown__trigger),
.rdr-field--error :deep(.rdr-number-input__field) {
  box-shadow: 0 0 0 var(--rdr-border-hairline) var(--rdr-color-danger);
}

.rdr-field--error :deep(.rdr-checkbox__box) {
  border-color: var(--rdr-color-danger);
  box-shadow: 0 0 0 var(--rdr-border-hairline) var(--rdr-color-danger);
}

.rdr-field--size-sm .rdr-field__label { font-size: var(--rdr-font-size-xs); }
.rdr-field--size-lg .rdr-field__label { font-size: var(--rdr-font-size-md); }

.rdr-field__sr-only {
  position: absolute;
  width: var(--rdr-border-hairline);
  height: var(--rdr-border-hairline);
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
</style>
