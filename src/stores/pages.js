import { defineStore } from 'pinia'
import { pagesService } from '@/services/pages.service'
import { retryWhileWaking } from '@/utils/retryWhileWaking'
import { readSavedContent, saveContent } from '@/utils/savedContent'

const SAVED_SLUGS_KEY = 'published-pages'

/** Where the browser keeps a page's content. */
export function savedPageKey(slug) {
  return `page:${slug}`
}

export const usePagesStore = defineStore('pages', {
  state: () => ({
    // What the server said last, also on an earlier visit. Null when it never answered.
    publishedSlugs: readSavedContent(SAVED_SLUGS_KEY),
  }),

  getters: {
    // A page only counts as hidden when the server says so, not when a request is slow or fails.
    isHidden: (state) => (slug) =>
      state.publishedSlugs !== null && !state.publishedSlugs.includes(slug),
  },

  actions: {
    async refreshPublishedPages() {
      try {
        const pages = await retryWhileWaking(() => pagesService.getPublicList())
        this.publishedSlugs = pages.map((page) => page.slug)
        saveContent(SAVED_SLUGS_KEY, this.publishedSlugs)
        // The list holds the whole pages, so opening one later needs no waiting.
        pages.forEach((page) => saveContent(savedPageKey(page.slug), page))
      } catch {
        // The menu keeps what it last knew.
      }
    },
  },
})
