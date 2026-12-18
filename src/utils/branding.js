// Also the name under the icon of the installed app. Phones that already installed it may
// keep the old name after a change.
export const APP_NAME = 'Orbit'

// Shown when the owner hasn't set a site name.
export const DEFAULT_SITE_TITLE = APP_NAME

export function firstNameFromTitle(title) {
  const trimmed = title?.trim()
  if (!trimmed) {
    return DEFAULT_SITE_TITLE.split(/\s+/)[0]
  }

  return trimmed.split(/\s+/)[0]
}

export function resolveSiteTitle(siteTitleFromApi) {
  return siteTitleFromApi?.trim() || DEFAULT_SITE_TITLE
}
