<template>
  <form
    ref="formElement"
    class="contact-form"
    novalidate
    @input="clearFieldError"
    @submit.prevent="handleSubmit"
  >
    <FormField
      id="contact-name"
      name="name"
      label="Name"
      :error="fieldErrors.name"
      v-slot="{ fieldAttrs }"
    >
      <input
        v-bind="fieldAttrs"
        v-model="form.name"
        type="text"
        class="form-input"
        required
      />
    </FormField>

    <FormField
      id="contact-email"
      name="email"
      label="Email *"
      :error="fieldErrors.email"
      v-slot="{ fieldAttrs }"
    >
      <input
        v-bind="fieldAttrs"
        v-model="form.email"
        type="email"
        class="form-input"
        required
      />
    </FormField>

    <FormField
      id="contact-subject"
      name="subject"
      label="Subject"
      :error="fieldErrors.subject"
      v-slot="{ fieldAttrs }"
    >
      <input
        v-bind="fieldAttrs"
        v-model="form.subject"
        type="text"
        class="form-input"
      />
    </FormField>

    <FormField
      id="contact-body"
      name="body"
      label="Message"
      :error="fieldErrors.body"
      v-slot="{ fieldAttrs }"
    >
      <textarea
        v-bind="fieldAttrs"
        v-model="form.body"
        class="form-textarea"
        maxlength="5000"
        required
      />
    </FormField>

    <!-- Spam trap: people never see this field, but bots fill it in. -->
    <div class="visually-hidden" aria-hidden="true">
      <label for="contact-website">Leave this field empty</label>
      <input
        id="contact-website"
        v-model="form.website"
        type="text"
        tabindex="-1"
        autocomplete="off"
      />
    </div>

    <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>
    <p v-if="success" class="form-success" role="status">{{ success }}</p>

    <BusyButton class="btn--primary" :busy="loading" busy-text="Sending…">{{ submitText }}</BusyButton>
  </form>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { messagesService } from '@/services/messages.service'
import BusyButton from '@/components/BusyButton.vue'
import FormField from '@/components/FormField.vue'
import { useFormErrors } from '@/composables/useFormErrors'

defineProps({
  submitText: { type: String, required: true },
})

const form = reactive({
  name: '',
  email: '',
  subject: '',
  body: '',
  website: '',
})

const loading = ref(false)
const success = ref('')
const formElement = ref(null)
const { fieldErrors, formError, checkFields, showRequestError, clearFieldError } = useFormErrors(formElement)

async function handleSubmit() {
  success.value = ''

  if (!checkFields()) {
    return
  }

  loading.value = true

  try {
    await messagesService.submitContact({ ...form })
    success.value = 'Message sent successfully.'
    form.name = ''
    form.email = ''
    form.subject = ''
    form.body = ''
  } catch (err) {
    showRequestError(err, 'Failed to send message.')
  } finally {
    loading.value = false
  }
}
</script>
