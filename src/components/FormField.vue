<template>
  <div class="form-group">
    <label class="form-label" :for="id">{{ label }}</label>
    <slot :field-attrs="fieldAttrs" />
    <p v-if="error" :id="errorId" class="form-error">{{ error }}</p>
    <p v-if="hint" :id="hintId" class="form-hint">{{ hint }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  id: { type: String, required: true },
  // Must match the name the server uses for this field in its errors.
  name: { type: String, required: true },
  label: { type: String, required: true },
  error: { type: String, default: '' },
  hint: { type: String, default: '' },
})

const errorId = computed(() => `${props.id}-error`)
const hintId = computed(() => `${props.id}-hint`)

const fieldAttrs = computed(() => ({
  id: props.id,
  name: props.name,
  'aria-invalid': props.error ? 'true' : undefined,
  'aria-describedby': [props.error && errorId.value, props.hint && hintId.value]
    .filter(Boolean)
    .join(' ') || undefined,
}))
</script>
