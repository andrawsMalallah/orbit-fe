<template>
  <ContentForm :state="contentForm">
    <TextField
      v-model="form.hero_label"
      name="hero_label"
      label="Small label"
      :error="contentForm.fieldErrors.hero_label"
      hint="Shown above the headline. Leave it empty to hide it."
      maxlength="100"
    />
    <TextField
      v-model="form.hero_headline"
      name="hero_headline"
      label="Headline"
      :error="contentForm.fieldErrors.hero_headline"
      hint="Leave it empty to show the site name."
      maxlength="255"
    />
    <TextField
      v-model="form.hero_role"
      name="hero_role"
      label="Role"
      :error="contentForm.fieldErrors.hero_role"
      placeholder="Full-stack developer"
      maxlength="100"
    />
    <TextField
      v-model="form.bio_text"
      name="bio_text"
      label="Intro text"
      :error="contentForm.fieldErrors.bio_text"
      maxlength="2000"
      multiline
    />

    <SwitchField v-model="form.show_availability" label="Show availability" />
    <TextField
      v-model="form.availability_text"
      name="availability_text"
      label="Availability text"
      :error="contentForm.fieldErrors.availability_text"
      placeholder="Open to work"
      maxlength="100"
      :required="form.show_availability"
    />

    <SwitchField
      v-model="form.show_hero_buttons"
      label="Show the buttons"
      hint="The Contact button also hides while the Contact page is off."
    />
    <div class="admin-form-grid">
      <TextField
        v-model="form.projects_button_text"
        name="projects_button_text"
        label="Projects button"
        :error="contentForm.fieldErrors.projects_button_text"
        :placeholder="DEFAULT_TEXTS.projectsButton"
        maxlength="50"
      />
      <TextField
        v-model="form.contact_button_text"
        name="contact_button_text"
        label="Contact button"
        :error="contentForm.fieldErrors.contact_button_text"
        :placeholder="DEFAULT_TEXTS.contactButton"
        maxlength="50"
      />
    </div>
  </ContentForm>
</template>

<script setup>
import { reactive } from 'vue'
import { settingsService } from '@/services/settings.service'
import { useContentForm } from '@/composables/useContentForm'
import { DEFAULT_LABELS, DEFAULT_TEXTS, resolveLabel } from '@/utils/siteDefaults'
import ContentForm from '@/components/dashboard/ContentForm.vue'
import SwitchField from '@/components/dashboard/SwitchField.vue'
import TextField from '@/components/dashboard/TextField.vue'

function readValues(settings) {
  return {
    hero_label: resolveLabel(settings.hero_label, DEFAULT_LABELS.hero),
    hero_headline: settings.hero_headline ?? '',
    hero_role: settings.hero_role ?? '',
    bio_text: settings.bio_text ?? '',
    show_availability: settings.show_availability ?? false,
    availability_text: settings.availability_text ?? '',
    show_hero_buttons: settings.show_hero_buttons ?? true,
    projects_button_text: settings.projects_button_text ?? '',
    contact_button_text: settings.contact_button_text ?? '',
  }
}

const form = reactive(readValues({}))

const contentForm = useContentForm({
  form,
  load: async () => readValues(await settingsService.getAdmin()),
  save: async () => readValues(await settingsService.update(form)),
  savedMessage: 'Top section saved.',
})
</script>
