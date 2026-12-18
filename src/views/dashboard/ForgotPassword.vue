<template>
  <AuthCard title="Forgot password" subtitle="Get a link to choose a new one">
    <p v-if="sentMessage" class="form-success" role="status">{{ sentMessage }}</p>

    <form
      v-else
      ref="formElement"
      novalidate
      @input="clearFieldError"
      @submit.prevent="handleSendLink"
    >
      <FormField
        id="forgot-email"
        name="email"
        label="Admin email"
        :error="fieldErrors.email"
        v-slot="{ fieldAttrs }"
      >
        <input
          v-bind="fieldAttrs"
          v-model="email"
          type="email"
          class="form-input"
          required
          autocomplete="email"
        />
      </FormField>

      <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>

      <BusyButton class="btn--primary btn--full" :busy="sending" busy-text="Sending…">
        Send link
      </BusyButton>
    </form>

    <RouterLink :to="{ name: 'dashboard-login' }" class="login-card__link">Back to log in</RouterLink>
  </AuthCard>
</template>

<script setup>
import { ref } from 'vue'
import AuthCard from '@/components/AuthCard.vue'
import BusyButton from '@/components/BusyButton.vue'
import FormField from '@/components/FormField.vue'
import { useFormErrors } from '@/composables/useFormErrors'
import { authService } from '@/services/auth.service'

const email = ref('')
const sending = ref(false)
const sentMessage = ref('')
const formElement = ref(null)
const { fieldErrors, formError, checkFields, clearFieldError, showRequestError } = useFormErrors(formElement)

async function handleSendLink() {
  if (!checkFields()) {
    return
  }

  sending.value = true

  try {
    const response = await authService.sendResetLink(email.value)
    sentMessage.value = response.message
  } catch (err) {
    showRequestError(err, 'The link could not be sent.')
  } finally {
    sending.value = false
  }
}
</script>
