import { nextTick, reactive, ref } from 'vue'
import { describeRequestError } from '@/utils/requestErrors'

const FIELDS_MESSAGE = 'Something went wrong. Please check the fields marked in red.'

// Plain messages for the browser's own checks, so every form shows errors the same way.
function browserCheckMessage(field) {
  const { validity } = field

  if (validity.valueMissing) return 'This field is required.'
  if (validity.typeMismatch && field.type === 'email') return 'Enter a valid email address.'
  if (validity.typeMismatch && field.type === 'url') {
    return 'Enter a full web address that starts with https:// or http://.'
  }
  if (validity.rangeUnderflow) return `Enter ${field.min} or a higher number.`
  if (validity.tooLong) return `Use at most ${field.maxLength} characters.`

  return field.validationMessage
}

/**
 * Keeps a form's errors: one per field, by field name, and one for the whole form.
 * Use it with FormField, and add "novalidate" to the form so the browser's own
 * pop-up messages don't appear as well.
 */
export function useFormErrors(formElement) {
  const fieldErrors = reactive({})
  const formError = ref('')

  function clearErrors() {
    Object.keys(fieldErrors).forEach((name) => delete fieldErrors[name])
    formError.value = ''
  }

  async function showFieldErrors(errors) {
    Object.assign(fieldErrors, errors)
    formError.value = FIELDS_MESSAGE

    await nextTick()
    formElement.value?.querySelector('[aria-invalid="true"]')?.focus()
  }

  // The server may name one item in a list, such as "tech_stack.0", that has a single field here.
  function findFieldName(serverName) {
    const parts = serverName.split('.')

    while (parts.length && !formElement.value?.elements[parts.join('.')]) {
      parts.pop()
    }

    return parts.join('.')
  }

  // Checks the fields before anything is sent. Returns false when one has a problem.
  function checkFields() {
    clearErrors()

    const invalidFields = [...formElement.value.elements].filter(
      (field) => field.name && !field.validity.valid,
    )

    if (!invalidFields.length) {
      return true
    }

    showFieldErrors(
      Object.fromEntries(invalidFields.map((field) => [field.name, browserCheckMessage(field)])),
    )

    return false
  }

  function showFormError(error, fallbackMessage) {
    clearErrors()
    formError.value = describeRequestError(error, fallbackMessage)
  }

  // Shows the server's errors next to the fields they belong to. Returns false when none belongs to a field.
  function showServerFieldErrors(error) {
    const matchedErrors = Object.entries(error.response?.data?.errors ?? {})
      .map(([name, messages]) => [findFieldName(name), messages[0]])
      .filter(([name]) => name)

    if (!matchedErrors.length) {
      return false
    }

    clearErrors()
    showFieldErrors(Object.fromEntries(matchedErrors))
    return true
  }

  // Shows an error from the server, next to the fields it belongs to when possible.
  function showRequestError(error, fallbackMessage) {
    if (!showServerFieldErrors(error)) {
      showFormError(error, fallbackMessage)
    }
  }

  // Call on the form's input event: the message goes away once the field is being fixed.
  function clearFieldError(event) {
    const { name } = event.target

    if (!fieldErrors[name]) {
      return
    }

    delete fieldErrors[name]

    if (!Object.keys(fieldErrors).length) {
      formError.value = ''
    }
  }

  return {
    fieldErrors,
    formError,
    checkFields,
    showFormError,
    showServerFieldErrors,
    showRequestError,
    clearFieldError,
    clearErrors,
  }
}
