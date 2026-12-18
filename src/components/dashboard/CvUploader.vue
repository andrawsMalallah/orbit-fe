<template>
  <div class="form-group" role="group" :aria-labelledby="labelId">
    <span :id="labelId" class="form-label">CV</span>
    <div class="image-uploader">
      <p class="cv-uploader__file">
        <template v-if="chosenFile">{{ chosenFile.name }} (uploaded when you save)</template>
        <a v-else-if="hasSavedCv" :href="savedUrl" target="_blank" rel="noopener noreferrer">
          Open the current CV
        </a>
        <template v-else>{{ removed ? 'Removed when you save' : 'No CV yet' }}</template>
      </p>

      <input
        ref="fileInput"
        type="file"
        name="cv"
        accept="application/pdf"
        class="visually-hidden"
        tabindex="-1"
        aria-hidden="true"
        @change="handleFileChange"
      />
      <div class="image-uploader__actions">
        <button
          ref="chooseButton"
          type="button"
          class="btn btn--small"
          :aria-describedby="hintId"
          @click="fileInput.click()"
        >
          {{ chosenFile || hasSavedCv ? 'Replace PDF' : 'Choose PDF' }}
        </button>
        <button
          v-if="chosenFile || hasSavedCv"
          type="button"
          class="btn btn--small btn--danger"
          @click="removeCv"
        >
          Remove
        </button>
      </div>
      <p :id="hintId" class="form-hint">Max {{ MAX_CV_SIZE_MB }} MB. PDF only.</p>
      <p v-if="fileProblem || error" class="form-error" role="alert">{{ fileProblem || error }}</p>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, useId } from 'vue'

// Keep in step with UploadCvRequest in the backend.
const MAX_CV_SIZE_MB = 5

const props = defineProps({
  savedUrl: { type: String, default: '' },
  // An error from the server about the file.
  error: { type: String, default: '' },
})

const emit = defineEmits(['edited'])

// Nothing is uploaded here. The form sends the chosen file when it is saved.
const chosenFile = defineModel('file', { type: File, default: null })
// True when the saved CV should be deleted on save.
const removed = defineModel('removed', { type: Boolean, default: false })

const labelId = useId()
const hintId = useId()
const fileInput = ref(null)
const chooseButton = ref(null)
const fileProblem = ref('')

const hasSavedCv = computed(() => Boolean(props.savedUrl) && !removed.value)

function findFileProblem(file) {
  if (file.type !== 'application/pdf') {
    return 'Choose a PDF file.'
  }

  if (file.size > MAX_CV_SIZE_MB * 1024 * 1024) {
    const sizeInMb = (file.size / 1024 / 1024).toFixed(1)
    return `This file is ${sizeInMb} MB. The CV can be up to ${MAX_CV_SIZE_MB} MB.`
  }

  return ''
}

function handleFileChange(event) {
  const selectedFile = event.target.files?.[0]
  // Lets the same file be chosen again, for example after removing it.
  event.target.value = ''

  if (!selectedFile) {
    return
  }

  emit('edited')
  fileProblem.value = findFileProblem(selectedFile)

  if (!fileProblem.value) {
    chosenFile.value = selectedFile
    removed.value = false
  }
}

function removeCv() {
  emit('edited')
  fileProblem.value = ''
  chosenFile.value = null
  removed.value = Boolean(props.savedUrl)
  // The Remove button disappears, so keyboard users need a new place to be.
  chooseButton.value?.focus()
}
</script>
