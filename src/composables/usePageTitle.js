import { ref, toValue, watchEffect } from 'vue'

/** The first part of the browser tab's title. Empty shows only the site's name. */
export const pageTitle = ref('')

/** Names the tab after something the page has to load first, such as a project. */
export function usePageTitle(title) {
  watchEffect(() => {
    pageTitle.value = toValue(title) || ''
  })
}
