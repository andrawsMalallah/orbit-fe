<template>
  <div class="form-group" role="group" :aria-labelledby="labelId">
    <span :id="labelId" class="form-label">{{ label }}</span>
    <div class="image-uploader">
      <div v-if="imageUrl" class="image-uploader__preview">
        <ImageWithPlaceholder :src="imageUrl" :alt="`${label} preview`">
          <div class="image-placeholder">Picture can't be loaded</div>
        </ImageWithPlaceholder>
      </div>
      <input
        ref="fileInput"
        type="file"
        :name="name"
        :accept="ACCEPTED_IMAGE_TYPES.join(',')"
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
          :disabled="preparing"
          :aria-describedby="hintId"
          @click="fileInput.click()"
        >
          <span v-if="preparing" class="btn__spinner" aria-hidden="true"></span>
          {{ chooseButtonText }}
        </button>
        <button
          v-if="imageUrl && !preparing"
          type="button"
          class="btn btn--small btn--danger"
          @click="removeImage"
        >
          Remove
        </button>
      </div>
      <p :id="hintId" class="form-hint">
        Max {{ MAX_IMAGE_SIZE_MB }} MB. JPG, PNG, GIF or WebP. Large pictures are shrunk first.
      </p>
      <p v-if="fileProblem || error" class="form-error" role="alert">{{ fileProblem || error }}</p>
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, useId, watch } from 'vue'
import ImageWithPlaceholder from '@/components/ImageWithPlaceholder.vue'
import { shrinkImage } from '@/utils/shrinkImage'

// Keep both in step with ValidatesProjectImages in the backend.
const MAX_IMAGE_SIZE_MB = 5
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']

const props = defineProps({
  // Must match the name the server uses for this picture.
  name: { type: String, required: true },
  label: { type: String, required: true },
  savedUrl: { type: String, default: '' },
  // An error from the server about this picture.
  error: { type: String, default: '' },
})

const emit = defineEmits(['edited'])

// Nothing is uploaded here. The form sends the chosen file when it is saved.
const chosenFile = defineModel('file', { type: File, default: null })
// True when the saved picture should be deleted on save.
const removed = defineModel('removed', { type: Boolean, default: false })
// Lets the form block Save while a picture is being shrunk.
const preparing = defineModel('preparing', { type: Boolean, default: false })

const labelId = useId()
const hintId = useId()
const fileInput = ref(null)
const chooseButton = ref(null)
const chosenFileUrl = ref('')
const fileProblem = ref('')

const imageUrl = computed(() => {
  if (chosenFile.value) return chosenFileUrl.value
  return removed.value ? '' : props.savedUrl
})

const chooseButtonText = computed(() => {
  if (preparing.value) return 'Preparing…'
  return imageUrl.value ? 'Replace image' : 'Choose image'
})

// The address of a chosen file takes up memory until it is released.
function releaseChosenFileUrl() {
  if (chosenFileUrl.value) {
    URL.revokeObjectURL(chosenFileUrl.value)
    chosenFileUrl.value = ''
  }
}

watch(chosenFile, (file) => {
  releaseChosenFileUrl()
  if (file) {
    chosenFileUrl.value = URL.createObjectURL(file)
  }
})

function findSizeProblem(file) {
  if (file.size <= MAX_IMAGE_SIZE_MB * 1024 * 1024) {
    return ''
  }

  const sizeInMb = (file.size / 1024 / 1024).toFixed(1)
  return `This picture is ${sizeInMb} MB. Pictures can be up to ${MAX_IMAGE_SIZE_MB} MB.`
}

async function handleFileChange(event) {
  const selectedFile = event.target.files?.[0]
  // Lets the same file be chosen again, for example after removing it.
  event.target.value = ''

  if (!selectedFile) {
    return
  }

  emit('edited')
  fileProblem.value = ''

  if (!ACCEPTED_IMAGE_TYPES.includes(selectedFile.type)) {
    fileProblem.value = 'Choose a JPG, PNG, GIF or WebP picture.'
    return
  }

  preparing.value = true
  const file = await shrinkImage(selectedFile)
  preparing.value = false

  // Check now, so saving isn't slowed down by a file the server refuses.
  fileProblem.value = findSizeProblem(file)
  if (!fileProblem.value) {
    chosenFile.value = file
    removed.value = false
  }
}

function removeImage() {
  emit('edited')
  fileProblem.value = ''
  chosenFile.value = null
  removed.value = Boolean(props.savedUrl)
  // The Remove button disappears, so keyboard users need a new place to be.
  chooseButton.value?.focus()
}

onBeforeUnmount(releaseChosenFileUrl)
</script>
