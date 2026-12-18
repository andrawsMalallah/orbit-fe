// Needed to send files. The browser adds the rest of the header itself.
export const FORM_DATA_REQUEST = { headers: { 'Content-Type': 'multipart/form-data' } }

/**
 * Turns form values into a request that can also carry files. Everything else becomes
 * text, so an empty value or an empty list is sent as '' and the server reads it as "none".
 */
export function toFormData(values) {
  const formData = new FormData()

  for (const [name, value] of Object.entries(values)) {
    if (Array.isArray(value) && value.length) {
      value.forEach((item) => formData.append(`${name}[]`, item))
    } else if (value instanceof File) {
      formData.append(name, value)
    } else if (typeof value === 'boolean') {
      formData.append(name, value ? '1' : '0')
    } else {
      formData.append(name, Array.isArray(value) ? '' : (value ?? ''))
    }
  }

  return formData
}
