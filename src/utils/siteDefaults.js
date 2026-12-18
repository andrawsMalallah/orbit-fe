/**
 * What the public site shows until the owner changes it.
 * The server only stores what the owner saved, so these texts exist in this file only.
 */

// Small labels above the headings. Saving one empty hides it.
export const DEFAULT_LABELS = {
  hero: 'Orbit / Interface',
  projects: 'SYS.01 / Selected work',
  about: 'About',
  aboutSkills: 'STACK / Skills',
  aboutLinks: 'LINK / Connect',
  contact: 'Contact',
  contactForm: 'MSG / Send a message',
}

// Headings and buttons. Saving one empty brings the default back.
export const DEFAULT_TEXTS = {
  projectsHeading: 'Projects',
  projectsButton: 'View projects',
  contactButton: 'Contact',
  cvButton: 'View CV',
  submitButton: 'Send message',
}

// The pages in the menu, in their default order. The names can change, the addresses can't.
const MENU_PAGES = [
  { page: 'projects', defaultLabel: 'Projects', path: '/' },
  { page: 'about', defaultLabel: 'About', path: '/about' },
  { page: 'contact', defaultLabel: 'Contact', path: '/contact' },
]

/** A label that was never saved shows its default, and one that was saved empty stays hidden. */
export function resolveLabel(savedLabel, defaultLabel) {
  return savedLabel === undefined ? defaultLabel : (savedLabel ?? '')
}

export function resolveText(savedText, defaultText) {
  return savedText || defaultText
}

/** The menu in the owner's order, with the page details added. */
export function resolveMenu(savedMenu) {
  const menu = savedMenu?.length ? savedMenu : MENU_PAGES.map(({ page }) => ({ page, label: '' }))

  return menu.map(({ page, label }) => {
    const details = MENU_PAGES.find((menuPage) => menuPage.page === page)
    return { ...details, customLabel: label ?? '', label: resolveText(label, details.defaultLabel) }
  })
}
