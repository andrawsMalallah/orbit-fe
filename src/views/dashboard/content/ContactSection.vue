<template>
  <ContentForm :state="contentForm">
    <SwitchField
      v-model="form.is_published"
      label="Show this page"
      hint="When off, the page and its menu link are hidden from visitors."
    />
    <TextField
      v-model="form.label"
      name="content.label"
      label="Small label"
      :error="contentForm.fieldErrors['content.label']"
      hint="Shown above the title. Leave it empty to hide it."
      maxlength="100"
    />
    <TextField
      v-model="form.title"
      name="title"
      label="Title"
      :error="contentForm.fieldErrors.title"
      placeholder="Contact"
      maxlength="255"
    />

    <div class="admin-form-grid">
      <TextField
        v-model="form.display_email"
        name="content.display_email"
        label="Email"
        :error="contentForm.fieldErrors['content.display_email']"
        type="email"
        maxlength="255"
      />
      <TextField
        v-model="form.display_phone"
        name="content.display_phone"
        label="Phone"
        :error="contentForm.fieldErrors['content.display_phone']"
        maxlength="50"
      />
    </div>
    <ContactFieldsEditor
      v-model="form.custom_fields"
      :field-errors="contentForm.fieldErrors"
      @rows-changed="contentForm.clearErrors"
    />

    <SwitchField v-model="form.form_enabled" label="Show the contact form" />
    <TextField
      v-model="form.form_label"
      name="content.form_label"
      label="Small label above the form"
      :error="contentForm.fieldErrors['content.form_label']"
      hint="Text before a / gets its own color. Leave it empty to hide the label."
      maxlength="100"
    />
    <TextField
      v-model="form.submit_button_text"
      name="content.submit_button_text"
      label="Send button text"
      :error="contentForm.fieldErrors['content.submit_button_text']"
      :placeholder="DEFAULT_TEXTS.submitButton"
      maxlength="50"
    />
  </ContentForm>
</template>

<script setup>
import { reactive } from 'vue'
import { useContentForm } from '@/composables/useContentForm'
import { usePageEditor } from '@/composables/usePageEditor'
import { DEFAULT_LABELS, DEFAULT_TEXTS, resolveLabel } from '@/utils/siteDefaults'
import ContactFieldsEditor from '@/components/dashboard/ContactFieldsEditor.vue'
import ContentForm from '@/components/dashboard/ContentForm.vue'
import SwitchField from '@/components/dashboard/SwitchField.vue'
import TextField from '@/components/dashboard/TextField.vue'

const { loadPage, savePage } = usePageEditor('contact')

function readValues({ is_published, title, content }) {
  return {
    is_published,
    title,
    label: resolveLabel(content.label, DEFAULT_LABELS.contact),
    display_email: content.display_email ?? '',
    display_phone: content.display_phone ?? '',
    custom_fields: content.custom_fields ?? [],
    form_enabled: content.form_enabled ?? true,
    form_label: resolveLabel(content.form_label, DEFAULT_LABELS.contactForm),
    submit_button_text: content.submit_button_text ?? '',
  }
}

const form = reactive(readValues({ is_published: true, title: '', content: {} }))

const contentForm = useContentForm({
  form,
  load: async () => readValues(await loadPage()),
  save: async () => {
    const { is_published, title, ...content } = form
    return readValues(await savePage({ is_published, title, content }))
  },
  savedMessage: 'Contact page saved.',
})
</script>
