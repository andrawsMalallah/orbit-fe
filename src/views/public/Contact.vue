<template>
  <section class="page-section">
    <div class="page-container">
      <ContentState :state="state">
        <article ref="pageRef">
          <header class="page-header">
            <p v-if="label" class="page-header__eyebrow" data-animate>{{ label }}</p>
            <h1 class="page-header__title" data-animate>{{ page.title || 'Contact' }}</h1>
          </header>

          <div :class="['contact-page__layout', { 'contact-page__layout--single': !hasContactInfo }]">
            <div
              v-if="hasContactInfo"
              class="contact-page__info hud-frame hud-frame--static"
              data-animate
            >
              <p v-if="page.content.display_email">
                <strong>Email</strong>
                <a :href="`mailto:${page.content.display_email}`">{{ page.content.display_email }}</a>
              </p>
              <p v-if="page.content.display_phone">
                <strong>Phone</strong>
                {{ page.content.display_phone }}
              </p>
              <p v-for="(field, index) in customFields" :key="index">
                <strong>{{ field.label }}</strong>
                <a v-if="isWebAddress(field.value)" :href="field.value" target="_blank" rel="noopener noreferrer">
                  {{ field.value }}
                </a>
                <template v-else>{{ field.value }}</template>
              </p>
            </div>

            <div
              v-if="page.content.form_enabled !== false"
              class="contact-page__form-panel hud-frame hud-frame--static"
              data-animate
            >
              <SectionLabel
                :text="resolveLabel(page.content.form_label, DEFAULT_LABELS.contactForm)"
              />
              <ContactForm
                :submit-text="resolveText(page.content.submit_button_text, DEFAULT_TEXTS.submitButton)"
              />
            </div>
          </div>
        </article>

        <template #outline>
          <OutlinePageHeader />
          <div class="contact-page__layout">
            <div class="contact-page__info hud-frame hud-frame--static"><OutlineText :lines="4" /></div>
            <div class="contact-page__form-panel hud-frame hud-frame--static">
              <div v-for="field in 3" :key="field" class="outline-field"></div>
              <div class="outline-field outline-field--tall"></div>
            </div>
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
import { animatePageHeader } from '@/composables/useAnimations'
import { usePageTitle } from '@/composables/usePageTitle'
import { usePublicContent } from '@/composables/usePublicContent'
import { DEFAULT_LABELS, DEFAULT_TEXTS, resolveLabel, resolveText } from '@/utils/siteDefaults'
import ContactForm from '@/components/public/ContactForm.vue'
import OutlinePageHeader from '@/components/loading/OutlinePageHeader.vue'
import OutlineText from '@/components/loading/OutlineText.vue'
import ContentState from '@/components/public/ContentState.vue'
import SectionLabel from '@/components/public/SectionLabel.vue'

const pageRef = ref(null)

const state = usePublicContent({
  key: savedPageKey('contact'),
  request: () => pagesService.getPublicBySlug('contact'),
  fallbackMessage: 'The page could not be loaded.',
})
const page = computed(() => state.content)

usePageTitle(() => page.value?.title || 'Contact')

const label = computed(() => resolveLabel(page.value?.content.label, DEFAULT_LABELS.contact))
const customFields = computed(() => page.value?.content.custom_fields ?? [])
const hasContactInfo = computed(() => {
  const content = page.value?.content
  return Boolean(content?.display_email || content?.display_phone || customFields.value.length)
})

function isWebAddress(value) {
  return /^https?:\/\//i.test(value)
}

watch(pageRef, (element) => {
  if (element) {
    animatePageHeader(element.querySelectorAll('[data-animate]'))
  }
})
</script>
