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
      placeholder="About"
      maxlength="255"
    />
    <TextField
      v-model="form.body"
      name="content.body"
      label="Text"
      :error="contentForm.fieldErrors['content.body']"
      hint="Leave an empty line between paragraphs."
      maxlength="20000"
      multiline
    />

    <SwitchField
      v-model="form.show_skills"
      label="Show skills"
      hint="The section also stays hidden while there are no visible skills."
    />
    <TextField
      v-model="form.skills_label"
      name="content.skills_label"
      label="Small label above the skills"
      :error="contentForm.fieldErrors['content.skills_label']"
      hint="Text before a / gets its own color. Leave it empty to hide the label."
      maxlength="100"
    />

    <SwitchField
      v-model="form.show_cv_button"
      label="Show the CV button"
      hint="Shown first in the links row, once a CV is uploaded."
    />
    <TextField
      v-model="form.cv_button_text"
      name="content.cv_button_text"
      label="CV button text"
      :error="contentForm.fieldErrors['content.cv_button_text']"
      :placeholder="DEFAULT_TEXTS.cvButton"
      maxlength="50"
    />
    <CvUploader
      v-model:file="form.cv_file"
      v-model:removed="form.remove_cv"
      :saved-url="savedCvUrl"
      :error="contentForm.fieldErrors.cv"
      @edited="delete contentForm.fieldErrors.cv"
    />

    <SwitchField v-model="form.show_social_links" label="Show social links" />
    <TextField
      v-model="form.social_links_label"
      name="content.social_links_label"
      label="Small label above the links"
      :error="contentForm.fieldErrors['content.social_links_label']"
      hint="Text before a / gets its own color. Leave it empty to hide the label."
      maxlength="100"
    />
    <p class="form-hint">
      The skills and links themselves are in <RouterLink to="/dashboard/profile" target="_blank">Profile</RouterLink>.
    </p>
  </ContentForm>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { settingsService } from '@/services/settings.service'
import { useContentForm } from '@/composables/useContentForm'
import { usePageEditor } from '@/composables/usePageEditor'
import { DEFAULT_LABELS, DEFAULT_TEXTS, resolveLabel } from '@/utils/siteDefaults'
import ContentForm from '@/components/dashboard/ContentForm.vue'
import CvUploader from '@/components/dashboard/CvUploader.vue'
import SwitchField from '@/components/dashboard/SwitchField.vue'
import TextField from '@/components/dashboard/TextField.vue'

const { loadPage, savePage } = usePageEditor('about')
const savedCvUrl = ref('')

// A freshly loaded or saved page never has a file waiting.
function readValues({ is_published, title, content }) {
  return {
    is_published,
    title,
    label: resolveLabel(content.label, DEFAULT_LABELS.about),
    body: content.body ?? '',
    show_skills: content.show_skills ?? true,
    skills_label: resolveLabel(content.skills_label, DEFAULT_LABELS.aboutSkills),
    show_cv_button: content.show_cv_button ?? true,
    cv_button_text: content.cv_button_text ?? '',
    show_social_links: content.show_social_links ?? true,
    social_links_label: resolveLabel(content.social_links_label, DEFAULT_LABELS.aboutLinks),
    cv_file: null,
    remove_cv: false,
  }
}

const form = reactive(readValues({ is_published: true, title: '', content: {} }))

async function load() {
  const [page, settings] = await Promise.all([loadPage(), settingsService.getAdmin()])
  savedCvUrl.value = settings.cv_url ?? ''
  return readValues(page)
}

// The texts go first: a mistake in one of them then stops the save before the file is sent.
async function save() {
  const { is_published, title, cv_file, remove_cv, ...content } = form
  const page = await savePage({ is_published, title, content })

  if (cv_file) {
    savedCvUrl.value = await settingsService.uploadCv(cv_file)
  } else if (remove_cv) {
    await settingsService.removeCv()
    savedCvUrl.value = ''
  }

  return readValues(page)
}

const contentForm = useContentForm({ form, load, save, savedMessage: 'About page saved.' })
</script>
