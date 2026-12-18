import { defineStore } from 'pinia'
import { settingsService } from '@/services/settings.service'
import { resolveSiteTitle } from '@/utils/branding'
import { retryWhileWaking } from '@/utils/retryWhileWaking'
import { readSavedContent, saveContent } from '@/utils/savedContent'
import {
  DEFAULT_LABELS,
  DEFAULT_TEXTS,
  resolveLabel,
  resolveMenu,
  resolveText,
} from '@/utils/siteDefaults'

const SAVED_SETTINGS_KEY = 'settings'

export const useSettingsStore = defineStore('settings', {
  state: () => {
    const savedSettings = readSavedContent(SAVED_SETTINGS_KEY)

    return {
      settings: savedSettings ?? {},
      // True once there are texts from an earlier visit or the first request is over, also when
      // it failed. Until then, the default texts would flash before the owner's own texts.
      isSettled: savedSettings !== null,
    }
  },

  getters: {
    siteTitle: (state) => resolveSiteTitle(state.settings.site_title),
    footerCopyright: (state) => state.settings.footer_copyright || '',
    menu: (state) => resolveMenu(state.settings.menu),

    heroLabel: (state) => resolveLabel(state.settings.hero_label, DEFAULT_LABELS.hero),
    heroHeadline() {
      return resolveText(this.settings.hero_headline, this.siteTitle)
    },
    heroRole: (state) => state.settings.hero_role || '',
    bioText: (state) => state.settings.bio_text || '',
    availability: (state) =>
      (state.settings.show_availability && state.settings.availability_text) || '',
    showHeroButtons: (state) => state.settings.show_hero_buttons ?? true,
    projectsButtonText: (state) =>
      resolveText(state.settings.projects_button_text, DEFAULT_TEXTS.projectsButton),
    contactButtonText: (state) =>
      resolveText(state.settings.contact_button_text, DEFAULT_TEXTS.contactButton),

    projectsLabel: (state) => resolveLabel(state.settings.projects_label, DEFAULT_LABELS.projects),
    projectsHeading: (state) =>
      resolveText(state.settings.projects_heading, DEFAULT_TEXTS.projectsHeading),

    socialLinks: (state) => state.settings.social_links ?? [],
    skills: (state) => state.settings.skills ?? [],
    cvUrl: (state) => state.settings.cv_url || '',
  },

  actions: {
    // Called when the site opens, and after every save in the dashboard so "View site" shows the change.
    async refresh() {
      try {
        this.settings = await retryWhileWaking(() => settingsService.getPublic())
        saveContent(SAVED_SETTINGS_KEY, this.settings)
      } catch {
        // The site keeps the last known texts, or the defaults.
      } finally {
        this.isSettled = true
      }
    },
  },
})
