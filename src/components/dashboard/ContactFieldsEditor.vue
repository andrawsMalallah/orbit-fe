<template>
  <OrderedRows
    v-model="fields"
    title="Other ways to contact you"
    hint="Shown below email and phone. A value that starts with https:// becomes a link."
    :create-row="() => ({ label: '', value: '' })"
    :max-rows="MAX_FIELDS"
    @rows-changed="emit('rows-changed')"
  >
    <template #default="{ row, index }">
      <TextField
        v-model="row.label"
        :name="`content.custom_fields.${index}.label`"
        label="Name"
        :error="fieldErrors[`content.custom_fields.${index}.label`]"
        maxlength="50"
        placeholder="Telegram"
        required
      />
      <TextField
        v-model="row.value"
        :name="`content.custom_fields.${index}.value`"
        label="Value"
        :error="fieldErrors[`content.custom_fields.${index}.value`]"
        maxlength="255"
        placeholder="@username"
        required
      />
    </template>
  </OrderedRows>
</template>

<script setup>
import OrderedRows from '@/components/dashboard/OrderedRows.vue'
import TextField from '@/components/dashboard/TextField.vue'

// Keep in step with UpdatePageRequest in the backend.
const MAX_FIELDS = 10

const fields = defineModel({ type: Array, required: true })

defineProps({
  fieldErrors: { type: Object, required: true },
})

const emit = defineEmits(['rows-changed'])
</script>
