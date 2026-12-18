import { pagesService } from '@/services/pages.service'
import { usePagesStore } from '@/stores/pages'

/** Loads and saves one of the fixed pages by its address, such as "about". */
export function usePageEditor(slug) {
  const pagesStore = usePagesStore()
  let pageId = null

  async function loadPage() {
    const pages = await pagesService.getAdminList()
    const page = pages.find((item) => item.slug === slug)
    pageId = page.id
    return page
  }

  async function savePage(values) {
    const page = await pagesService.update(pageId, values)
    // "View site" in the menu marks hidden pages.
    pagesStore.refreshPublishedPages()
    return page
  }

  return { loadPage, savePage }
}
