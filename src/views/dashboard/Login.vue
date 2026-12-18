<template>
  <AuthCard title="Log in" subtitle="Manage your Orbit content">
    <form ref="formElement" novalidate @input="clearFieldError" @submit.prevent="handleLogin">
      <FormField
        id="email"
        name="email"
        label="Email"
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

      <FormField
        id="password"
        name="password"
        label="Password"
        :error="fieldErrors.password"
        v-slot="{ fieldAttrs }"
      >
        <input
          v-bind="fieldAttrs"
          v-model="password"
          type="password"
          class="form-input"
          required
          autocomplete="current-password"
        />
      </FormField>

      <p v-if="authStore.notice" class="form-success" role="status">{{ authStore.notice }}</p>
      <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>

      <BusyButton class="btn--primary btn--full" :busy="authStore.loading" busy-text="Logging in…">
        Log in
      </BusyButton>
    </form>

    <RouterLink :to="{ name: 'dashboard-forgot-password' }" class="login-card__link">
      Forgot password?
    </RouterLink>
  </AuthCard>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import AuthCard from '@/components/AuthCard.vue'
import BusyButton from '@/components/BusyButton.vue'
import FormField from '@/components/FormField.vue'
import { useFormErrors } from '@/composables/useFormErrors'

const authStore = useAuthStore()
const router = useRouter()
const route = useRoute()

const email = ref('')
const password = ref('')
const formElement = ref(null)
const { fieldErrors, formError, checkFields, clearFieldError, showFormError } = useFormErrors(formElement)

function safeRedirect(target) {
  if (typeof target === 'string' && target.startsWith('/') && !target.startsWith('//')) {
    return target
  }

  return '/dashboard'
}

async function handleLogin() {
  if (!checkFields()) {
    return
  }

  try {
    await authStore.login(email.value, password.value)
    const redirect = safeRedirect(route.query.redirect)
    router.push(redirect)
  } catch (err) {
    // Shown for the whole form, so it never says whether the email or the password was wrong.
    showFormError(err, 'Login failed.')
  }
}
</script>
