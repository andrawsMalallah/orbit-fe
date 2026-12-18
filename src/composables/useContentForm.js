import { onMounted, reactive, ref } from 'vue'
import { onBeforeRouteLeave } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useNotificationsStore } from '@/stores/notifications'
import { useSettingsStore } from '@/stores/settings'
import { useFormErrors } from '@/composables/useFormErrors'
import { useLoader } from '@/composables/useLoader'
import { useUnsavedChanges } from '@/composables/useUnsavedChanges'
import { describeRequestError } from '@/utils/requestErrors'

/**
 * Everything a form that edits site content needs: loading, saving, errors, pop-up messages
 * and a question before unsaved changes are lost. Show it with ContentForm.vue.
 *
 * "load" and "save" return the form's values as the server has them.
 */
export function useContentForm({ form, load, save, savedMessage }) {
  const authStore = useAuthStore()
  const notificationsStore = useNotificationsStore()
  const settingsStore = useSettingsStore()

  const formElement = ref(null)
  const saving = ref(false)
  const { fieldErrors, formError, checkFields, showServerFieldErrors, clearFieldError, clearErrors } =
    useFormErrors(formElement)
  const { markSaved, confirmDiscard } = useUnsavedChanges(() => form)

  function fillForm(values) {
    Object.assign(form, values)
    markSaved()
  }

  const loader = useLoader(async () => fillForm(await load()), 'The content could not be loaded.')

  async function submit() {
    if (saving.value || !checkFields()) {
      return
    }

    saving.value = true

    try {
      fillForm(await save())
      notificationsStore.success(savedMessage)
      settingsStore.refresh()
    } catch (error) {
      if (!showServerFieldErrors(error)) {
        notificationsStore.error(describeRequestError(error, 'The changes could not be saved.'))
      }
    } finally {
      saving.value = false
    }
  }

  markSaved()
  onMounted(loader.load)

  // After the login ends there is nothing left to save to, so don't hold the owner back.
  onBeforeRouteLeave(() => !authStore.isAuthenticated || confirmDiscard())

  return reactive({
    ...loader,
    formElement,
    saving,
    fieldErrors,
    formError,
    submit,
    clearFieldError,
    clearErrors,
    setFormElement: (element) => {
      formElement.value = element
    },
  })
}
