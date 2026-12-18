<template>
  <div>
    <Hero v-if="settingsStore.isSettled" />
    <HeroOutline v-else :state="projects" />

    <section id="projects" ref="projectsSection" class="projects-section">
      <div v-if="settingsStore.isSettled" class="projects-section__header">
        <SectionLabel :text="settingsStore.projectsLabel" />
        <h2 class="projects-section__title">{{ settingsStore.projectsHeading }}</h2>
      </div>

      <!-- The outline at the top already tells what is going on. -->
      <LoadingOutline v-if="!settingsStore.isSettled && !projects.content">
        <div class="projects-section__header">
          <div class="section-label"><span class="outline-bar outline-bar--label"></span></div>
          <div class="projects-section__title"><span class="outline-bar outline-bar--label"></span></div>
        </div>
        <ProjectsOutline />
      </LoadingOutline>
      <ContentState v-else :state="projects" loading-text="Loading projects">
        <div
          v-if="projects.content.length"
          ref="projectsGrid"
          :class="['projects-grid', { 'projects-grid--single': projects.content.length === 1 }]"
        >
          <ProjectCard
            v-for="(project, index) in projects.content"
            :key="project.id"
            :project="project"
            :index="index"
          />
        </div>
        <p v-else class="empty-text">No projects yet.</p>

        <template #outline><ProjectsOutline /></template>
      </ContentState>
    </section>
  </div>
</template>

<script setup>
import { onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { projectsService } from '@/services/projects.service'
import { useSettingsStore } from '@/stores/settings'
import { animateScrollReveal } from '@/composables/useAnimations'
import { usePublicContent } from '@/composables/usePublicContent'
import HeroOutline from '@/components/loading/HeroOutline.vue'
import LoadingOutline from '@/components/loading/LoadingOutline.vue'
import ProjectsOutline from '@/components/loading/ProjectsOutline.vue'
import ContentState from '@/components/public/ContentState.vue'
import Hero from '@/components/public/Hero.vue'
import ProjectCard from '@/components/public/ProjectCard.vue'
import SectionLabel from '@/components/public/SectionLabel.vue'

const route = useRoute()
const settingsStore = useSettingsStore()
const projectsSection = ref(null)
const projectsGrid = ref(null)
let cleanupScrollReveal = () => {}

const projects = usePublicContent({
  key: 'projects',
  request: () => projectsService.getPublicList(),
  fallbackMessage: 'The projects could not be loaded.',
})

// The grid appears once there is content, right away or after loading.
watch(projectsGrid, (grid) => {
  cleanupScrollReveal()
  cleanupScrollReveal = grid ? animateScrollReveal('.project-card', projectsSection.value) : () => {}
})

// On a first visit to /projects, the page is too short to scroll down until everything is here.
const isComplete = () => settingsStore.isSettled && Boolean(projects.content)

if (route.hash === '#projects' && !isComplete()) {
  const stopWaiting = watch(
    isComplete,
    () => {
      stopWaiting()
      projectsSection.value?.scrollIntoView()
    },
    { flush: 'post' },
  )
}

onUnmounted(() => cleanupScrollReveal())
</script>
