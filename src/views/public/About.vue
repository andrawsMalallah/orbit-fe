<template>
  <section class="page-section">
    <div class="page-container">
      <ContentState :state="state">
        <article ref="pageRef">
          <header class="page-header">
            <p v-if="label" class="page-header__eyebrow" data-animate>{{ label }}</p>
            <h1 class="page-header__title" data-animate>{{ page.title || 'About' }}</h1>
          </header>

          <div v-if="page.content.body" class="about-page__body page-content hud-frame hud-frame--static" data-animate>
            <p v-for="(paragraph, index) in page.content.body.split('\n\n')" :key="index">
              {{ paragraph }}
            </p>
          </div>

          <div v-if="skills.length" class="about-page__skills" data-animate>
            <SectionLabel :text="resolveLabel(page.content.skills_label, DEFAULT_LABELS.aboutSkills)" />
            <ul class="skill-list" aria-label="Skills">
              <li v-for="(skill, index) in skills" :key="index" class="skill-list__item">
                {{ skill.label }}
              </li>
            </ul>
          </div>

          <div v-if="cvUrl || socialLinks.length" class="about-page__social" data-animate>
            <SectionLabel
              :text="resolveLabel(page.content.social_links_label, DEFAULT_LABELS.aboutLinks)"
            />
            <SocialLinks
              :links="socialLinks"
              :cv-url="cvUrl"
              :cv-text="resolveText(page.content.cv_button_text, DEFAULT_TEXTS.cvButton)"
            />
          </div>
        </article>

        <template #outline>
          <OutlinePageHeader />
          <div class="about-page__body page-content hud-frame hud-frame--static">
            <OutlineText :lines="6" />
          </div>
        </template>
      </ContentState>
    </div>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { pagesService } from '@/services/pages.service'
import { savedPageKey } from '@/stores/pages'
import { useSettingsStore } from '@/stores/settings'
import { animatePageHeader } from '@/composables/useAnimations'
import { usePageTitle } from '@/composables/usePageTitle'
import { usePublicContent } from '@/composables/usePublicContent'
import { DEFAULT_LABELS, DEFAULT_TEXTS, resolveLabel, resolveText } from '@/utils/siteDefaults'
import OutlinePageHeader from '@/components/loading/OutlinePageHeader.vue'
import OutlineText from '@/components/loading/OutlineText.vue'
import ContentState from '@/components/public/ContentState.vue'
import SectionLabel from '@/components/public/SectionLabel.vue'
import SocialLinks from '@/components/public/SocialLinks.vue'

const settingsStore = useSettingsStore()
const pageRef = ref(null)

const state = usePublicContent({
  key: savedPageKey('about'),
  request: () => pagesService.getPublicBySlug('about'),
  fallbackMessage: 'The page could not be loaded.',
})
const page = computed(() => state.content)

usePageTitle(() => page.value?.title || 'About')

const label = computed(() => resolveLabel(page.value?.content.label, DEFAULT_LABELS.about))
// Each has its own switch in the dashboard, so one can show without the others.
const skills = computed(() =>
  page.value?.content.show_skills === false ? [] : settingsStore.skills,
)
const cvUrl = computed(() =>
  page.value?.content.show_cv_button === false ? '' : settingsStore.cvUrl,
)
const socialLinks = computed(() =>
  page.value?.content.show_social_links === false ? [] : settingsStore.socialLinks,
)

watch(pageRef, (element) => {
  if (element) {
    animatePageHeader(element.querySelectorAll('[data-animate]'))
  }
})
</script>
