<template>
  <ContentForm :state="contentForm">
    <TextField
      v-model="form.projects_label"
      name="projects_label"
      label="Small label"
      :error="contentForm.fieldErrors.projects_label"
      hint="Text before a / gets its own color. Leave it empty to hide the label."
      maxlength="100"
    />
    <TextField
      v-model="form.projects_heading"
      name="projects_heading"
      label="Heading"
      :error="contentForm.fieldErrors.projects_heading"
      :placeholder="DEFAULT_TEXTS.projectsHeading"
      maxlength="100"
    />
    <p class="form-hint">
      To add or edit the projects themselves, open
      <RouterLink to="/dashboard/projects" target="_blank">Projects</RouterLink>.
    </p>
  </ContentForm>
</template>

<script setup>
import { reactive } from 'vue'
import { settingsService } from '@/services/settings.service'
import { useContentForm } from '@/composables/useContentForm'
import { DEFAULT_LABELS, DEFAULT_TEXTS, resolveLabel } from '@/utils/siteDefaults'
import ContentForm from '@/components/dashboard/ContentForm.vue'
import TextField from '@/components/dashboard/TextField.vue'

function readValues(settings) {
  return {
    projects_label: resolveLabel(settings.projects_label, DEFAULT_LABELS.projects),
    projects_heading: settings.projects_heading ?? '',
  }
}

const form = reactive(readValues({}))

const contentForm = useContentForm({
  form,
  load: async () => readValues(await settingsService.getAdmin()),
  save: async () => readValues(await settingsService.update(form)),
  savedMessage: 'Projects section saved.',
})
</script>
