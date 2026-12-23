<template>
  <ContentForm :state="contentForm" title="Skills" save-text="Save skills">
    <OrderedRows
      v-model="form.skills"
      title="Skills"
      hide-title
      hint="Shown on the About page in this order."
      :create-row="() => ({ label: '', is_visible: true })"
      :max-rows="MAX_SKILLS"
      @rows-changed="contentForm.clearErrors"
    >
      <template #default="{ row, index }">
        <TextField
          v-model="row.label"
          :name="`skills.${index}.label`"
          label="Name"
          :error="contentForm.fieldErrors[`skills.${index}.label`]"
          maxlength="50"
          placeholder="Laravel"
          required
        />
        <SwitchField
          v-model="row.is_visible"
          label="Visible"
          class="ordered-rows__switch ordered-rows__switch--beside"
        />
      </template>
    </OrderedRows>
  </ContentForm>
</template>

<script setup>
import { reactive } from 'vue'
import { settingsService } from '@/services/settings.service'
import { useContentForm } from '@/composables/useContentForm'
import ContentForm from '@/components/dashboard/ContentForm.vue'
import OrderedRows from '@/components/dashboard/OrderedRows.vue'
import SwitchField from '@/components/dashboard/SwitchField.vue'
import TextField from '@/components/dashboard/TextField.vue'

// Keep in step with UpdateSiteSettingsRequest in the backend.
const MAX_SKILLS = 40

const form = reactive({ skills: [] })

function readValues(settings) {
  return { skills: settings.skills ?? [] }
}

const contentForm = useContentForm({
  form,
  load: async () => readValues(await settingsService.getAdmin()),
  save: async () => readValues(await settingsService.update(form)),
  savedMessage: 'Skills saved.',
})
</script>
