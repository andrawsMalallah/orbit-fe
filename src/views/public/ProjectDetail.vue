<template>
  <section class="page-section">
    <div class="page-container">
      <ContentState :state="state" loading-text="Loading project">
        <article ref="pageRef">
          <div
            v-if="project.cover_image_url"
            class="project-detail__cover hud-frame hud-frame--static hud-frame--picture"
            data-animate
          >
            <ImageWithPlaceholder :src="project.cover_image_url" :alt="project.name">
              <StarPattern :seed="project.slug" />
            </ImageWithPlaceholder>
          </div>

          <header class="project-detail__header page-header">
            <p class="page-header__eyebrow" data-animate>Project</p>
            <div class="project-card__meta" data-animate>
              <h1 class="page-header__title">{{ project.name }}</h1>
              <span :class="['status-badge', `status-badge--${project.status}`]">
                {{ project.status.replace('_', ' ') }}
              </span>
            </div>
            <p v-if="project.tagline" class="project-card__tagline" data-animate>{{ project.tagline }}</p>
            <div v-if="project.tech_stack?.length" class="project-card__tech" data-animate>
              <span v-for="tech in project.tech_stack" :key="tech" class="tech-tag">{{ tech }}</span>
            </div>
          </header>

          <p v-if="project.description" class="project-detail__description" data-animate>
            {{ project.description }}
          </p>

          <div v-if="project.full_description" class="page-content hud-frame hud-frame--static" data-animate>
            <FormattedText :text="project.full_description" />
          </div>

          <div v-if="project.live_url || project.repo_url" class="project-detail__links" data-animate>
            <a
              v-if="project.live_url"
              :href="project.live_url"
              class="btn btn--primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live demo
            </a>
            <a
              v-if="project.repo_url"
              :href="project.repo_url"
              class="btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Repository
            </a>
          </div>

          <div v-if="!pagesStore.isHidden('contact')" class="project-detail__contact" data-animate>
            <p>Have a question about this project?</p>
            <RouterLink to="/contact" class="btn">{{ settingsStore.contactButtonText }}</RouterLink>
          </div>
        </article>

        <template #outline>
          <OutlinePageHeader />
          <div class="page-content hud-frame hud-frame--static"><OutlineText title :lines="6" /></div>
        </template>
      </ContentState>
    </div>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { projectsService } from '@/services/projects.service'
import { usePagesStore } from '@/stores/pages'
import { useSettingsStore } from '@/stores/settings'
import { animatePageHeader } from '@/composables/useAnimations'
import { usePageTitle } from '@/composables/usePageTitle'
import { usePublicContent } from '@/composables/usePublicContent'
import { readSavedContent } from '@/utils/savedContent'
import ImageWithPlaceholder from '@/components/ImageWithPlaceholder.vue'
import OutlinePageHeader from '@/components/loading/OutlinePageHeader.vue'
import OutlineText from '@/components/loading/OutlineText.vue'
import ContentState from '@/components/public/ContentState.vue'
import FormattedText from '@/components/public/FormattedText.vue'
import StarPattern from '@/components/public/StarPattern.vue'

const pagesStore = usePagesStore()
const settingsStore = useSettingsStore()
const pageRef = ref(null)

// PublicLayout makes a new page for every address, so this never changes.
const { slug } = useRoute().params

const state = usePublicContent({
  key: `project:${slug}`,
  request: () => projectsService.getPublicBySlug(slug),
  // The list on the main page already holds every project in full.
  findSaved: () => readSavedContent('projects')?.find((project) => project.slug === slug),
  fallbackMessage: 'The project could not be loaded.',
})
const project = computed(() => state.content)

usePageTitle(() => project.value?.name)

watch(pageRef, (page) => {
  if (page) {
    animatePageHeader(page.querySelectorAll('[data-animate]'))
  }
})
</script>
