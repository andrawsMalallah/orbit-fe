<template>
  <div>
    <header class="dashboard-header">
      <h1 class="dashboard-header__title">Profile</h1>
      <p class="dashboard-header__subtitle">Your admin account, skills and social links</p>
    </header>

    <div class="admin-panel">
      <h2 class="admin-panel__title">Account</h2>
      <form ref="formElement" novalidate @input="clearFieldError" @submit.prevent="handleProfileSave">
        <div class="admin-form-grid">
          <FormField
            id="profile-name"
            name="name"
            label="Name"
            :error="fieldErrors.name"
            v-slot="{ fieldAttrs }"
          >
            <input v-bind="fieldAttrs" v-model="profileForm.name" type="text" class="form-input" />
          </FormField>
          <FormField
            id="profile-email"
            name="email"
            label="Email"
            :error="fieldErrors.email"
            v-slot="{ fieldAttrs }"
          >
            <input v-bind="fieldAttrs" v-model="profileForm.email" type="email" class="form-input" />
          </FormField>
        </div>

        <div class="admin-form-grid">
          <FormField
            id="profile-password"
            name="password"
            label="New password"
            :error="fieldErrors.password"
            hint="Changing it logs you out on every device."
            v-slot="{ fieldAttrs }"
          >
            <input v-bind="fieldAttrs" v-model="profileForm.password" type="password" class="form-input" />
          </FormField>
          <FormField
            id="profile-password-confirm"
            name="password_confirmation"
            label="Confirm password"
            :error="fieldErrors.password_confirmation"
            v-slot="{ fieldAttrs }"
          >
            <input
              v-bind="fieldAttrs"
              v-model="profileForm.password_confirmation"
              type="password"
              class="form-input"
            />
          </FormField>
        </div>

        <FormField
          id="profile-current-password"
          name="current_password"
          label="Current password"
          :error="fieldErrors.current_password"
          v-slot="{ fieldAttrs }"
        >
          <input
            v-bind="fieldAttrs"
            v-model="profileForm.current_password"
            type="password"
            class="form-input"
            required
          />
        </FormField>

        <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>

        <BusyButton class="btn--primary" :busy="profileSaving">Update profile</BusyButton>
      </form>
    </div>

    <h2 class="admin-panel__title">Skills</h2>
    <SkillsForm />

    <h2 class="admin-panel__title">Social links</h2>
    <SocialLinksForm />
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useNotificationsStore } from '@/stores/notifications'
import BusyButton from '@/components/BusyButton.vue'
import FormField from '@/components/FormField.vue'
import SkillsForm from '@/components/dashboard/SkillsForm.vue'
import SocialLinksForm from '@/components/dashboard/SocialLinksForm.vue'
import { useFormErrors } from '@/composables/useFormErrors'
import { describeRequestError } from '@/utils/requestErrors'

const authStore = useAuthStore()
const notificationsStore = useNotificationsStore()
const router = useRouter()

const profileForm = reactive({
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
  current_password: '',
})

const profileSaving = ref(false)
const formElement = ref(null)
const { fieldErrors, formError, checkFields, showServerFieldErrors, clearFieldError } =
  useFormErrors(formElement)

async function handleProfileSave() {
  if (!checkFields()) {
    return
  }

  profileSaving.value = true

  const payload = {
    current_password: profileForm.current_password,
  }

  if (profileForm.name) payload.name = profileForm.name
  if (profileForm.email) payload.email = profileForm.email
  if (profileForm.password) {
    payload.password = profileForm.password
    payload.password_confirmation = profileForm.password_confirmation
  }

  try {
    await authStore.updateProfile(payload)

    if (payload.password) {
      authStore.endLoginAfterPasswordChange()
      router.push({ name: 'dashboard-login' })
      return
    }

    notificationsStore.success('Profile updated.')
    profileForm.password = ''
    profileForm.password_confirmation = ''
    profileForm.current_password = ''
  } catch (err) {
    if (!showServerFieldErrors(err)) {
      notificationsStore.error(describeRequestError(err, 'The profile could not be saved.'))
    }
  } finally {
    profileSaving.value = false
  }
}

onMounted(() => {
  profileForm.name = authStore.user?.name || ''
  profileForm.email = authStore.user?.email || ''
})
</script>
