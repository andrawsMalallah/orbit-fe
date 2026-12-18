<template>
  <ContentForm :state="contentForm">
    <TextField
      v-model="form.site_title"
      name="site_title"
      label="Site name"
      :error="contentForm.fieldErrors.site_title"
      :placeholder="DEFAULT_SITE_TITLE"
      hint="Shown beside the logo and in the browser tab."
      maxlength="100"
    />
    <TextField
      v-model="form.footer_copyright"
      name="footer_copyright"
      label="Footer text"
      :error="contentForm.fieldErrors.footer_copyright"
      hint="Leave it empty to show the year and the site name."
      maxlength="255"
    />
  </ContentForm>
</template>

<script setup>
import { reactive } from 'vue'
import { settingsService } from '@/services/settings.service'
import { useContentForm } from '@/composables/useContentForm'
import { DEFAULT_SITE_TITLE } from '@/utils/branding'
import ContentForm from '@/components/dashboard/ContentForm.vue'
import TextField from '@/components/dashboard/TextField.vue'

function readValues(settings) {
  return {
    site_title: settings.site_title ?? '',
    footer_copyright: settings.footer_copyright ?? '',
  }
}

const form = reactive(readValues({}))

const contentForm = useContentForm({
  form,
  load: async () => readValues(await settingsService.getAdmin()),
  save: async () => readValues(await settingsService.update(form)),
  savedMessage: 'Brand saved.',
})
</script>
