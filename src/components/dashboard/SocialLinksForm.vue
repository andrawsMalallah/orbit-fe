<template>
  <ContentForm :state="contentForm" title="Social links" save-text="Save links">
    <OrderedRows
      v-model="form.social_links"
      title="Links"
      hide-title
      hint="Shown on the About page in this order."
      :create-row="() => ({ label: '', url: '', is_visible: true })"
      :max-rows="MAX_LINKS"
      @rows-changed="contentForm.clearErrors"
    >
      <template #default="{ row, index }">
        <TextField
          v-model="row.label"
          :name="`social_links.${index}.label`"
          label="Name"
          :error="contentForm.fieldErrors[`social_links.${index}.label`]"
          maxlength="50"
          placeholder="GitHub"
          required
        />
        <TextField
          v-model="row.url"
          :name="`social_links.${index}.url`"
          label="Web address"
          :error="contentForm.fieldErrors[`social_links.${index}.url`]"
          type="url"
          maxlength="500"
          placeholder="https://github.com/username"
          required
        />
        <SwitchField v-model="row.is_visible" label="Visible" class="ordered-rows__switch" />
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
const MAX_LINKS = 10

const form = reactive({ social_links: [] })

function readValues(settings) {
  return { social_links: settings.social_links ?? [] }
}

const contentForm = useContentForm({
  form,
  load: async () => readValues(await settingsService.getAdmin()),
  save: async () => readValues(await settingsService.update(form)),
  savedMessage: 'Links saved.',
})
</script>
