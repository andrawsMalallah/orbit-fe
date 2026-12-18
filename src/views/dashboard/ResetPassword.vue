<template>
  <AuthCard title="New password" subtitle="Choose the password you'll log in with">
    <template v-if="token">
      <form ref="formElement" novalidate @input="clearFieldError" @submit.prevent="handleReset">
        <FormField
          id="reset-email"
          name="email"
          label="Admin email"
          :error="fieldErrors.email"
          v-slot="{ fieldAttrs }"
        >
          <input
            v-bind="fieldAttrs"
            v-model="resetForm.email"
            type="email"
            class="form-input"
            required
            autocomplete="email"
          />
        </FormField>

        <FormField
          id="reset-password"
          name="password"
          label="New password"
          :error="fieldErrors.password"
          hint="At least 8 characters. Changing it logs you out on every device."
          v-slot="{ fieldAttrs }"
        >
          <input
            v-bind="fieldAttrs"
            v-model="resetForm.password"
            type="password"
            class="form-input"
            required
            autocomplete="new-password"
          />
        </FormField>

        <FormField
          id="reset-password-confirm"
          name="password_confirmation"
          label="Confirm new password"
          :error="fieldErrors.password_confirmation"
          v-slot="{ fieldAttrs }"
        >
          <input
            v-bind="fieldAttrs"
            v-model="resetForm.password_confirmation"
            type="password"
            class="form-input"
            required
            autocomplete="new-password"
          />
        </FormField>

        <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>

        <BusyButton class="btn--primary btn--full" :busy="saving" busy-text="Saving…">
          Save new password
        </BusyButton>
      </form>

      <RouterLink :to="{ name: 'dashboard-forgot-password' }" class="login-card__link">
        Ask for a new link
      </RouterLink>
    </template>

    <template v-else>
      <p class="form-error" role="alert">
        This link is incomplete. Open the link from the email again, or ask for a new one.
      </p>
      <RouterLink :to="{ name: 'dashboard-forgot-password' }" class="login-card__link">
        Ask for a new link
      </RouterLink>
    </template>
  </AuthCard>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AuthCard from '@/components/AuthCard.vue'
import BusyButton from '@/components/BusyButton.vue'
import FormField from '@/components/FormField.vue'
import { useFormErrors } from '@/composables/useFormErrors'
import { authService } from '@/services/auth.service'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

// The link's secret is kept in the page, then taken out of the address bar so it
// doesn't stay in the browser's history.
const token = typeof route.query.token === 'string' ? route.query.token : ''
const resetForm = reactive({
  email: typeof route.query.email === 'string' ? route.query.email : '',
  password: '',
  password_confirmation: '',
})

if (token) {
  router.replace({ query: {} })
}

const saving = ref(false)
const formElement = ref(null)
const { fieldErrors, formError, checkFields, clearFieldError, showRequestError } = useFormErrors(formElement)

async function handleReset() {
  if (!checkFields()) {
    return
  }

  saving.value = true

  try {
    await authService.resetPassword({ token, ...resetForm })
    // Every login has ended on the server, this browser's included.
    authStore.endLoginAfterPasswordChange()
    router.push({ name: 'dashboard-login' })
  } catch (err) {
    showRequestError(err, 'The password could not be changed.')
  } finally {
    saving.value = false
  }
}
</script>
