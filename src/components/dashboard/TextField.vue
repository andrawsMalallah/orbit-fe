<template>
  <FormField :id="id" :name="name" :label="label" :error="error" :hint="hint" v-slot="{ fieldAttrs }">
    <textarea
      v-if="multiline"
      v-bind="{ ...fieldAttrs, ...$attrs }"
      v-model="value"
      class="form-textarea"
    />
    <input v-else v-bind="{ ...fieldAttrs, ...$attrs }" v-model="value" class="form-input" />
  </FormField>
</template>

<script setup>
import { useId } from 'vue'
import FormField from '@/components/FormField.vue'

// Extra attributes such as maxlength, type or placeholder go to the input itself.
defineOptions({ inheritAttrs: false })

const value = defineModel({ type: String, default: '' })

defineProps({
  // Must match the name the server uses for this field in its errors.
  name: { type: String, required: true },
  label: { type: String, required: true },
  error: { type: String, default: '' },
  hint: { type: String, default: '' },
  multiline: { type: Boolean, default: false },
})

const id = useId()
</script>
