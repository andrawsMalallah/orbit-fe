<template>
  <article class="project-card hud-frame hud-frame--picture">
    <RouterLink :to="`/projects/${project.slug}`" class="project-card__link">
      <div class="project-card__image">
        <span v-if="index !== undefined" class="project-card__index">
          {{ formattedIndex }}
        </span>
        <ImageWithPlaceholder :src="project.thumbnail_url || ''" :alt="project.name">
          <StarPattern :seed="project.slug" />
        </ImageWithPlaceholder>
      </div>
      <div class="project-card__body">
        <div class="project-card__meta">
          <h3 class="project-card__name">{{ project.name }}</h3>
          <span :class="['status-badge', `status-badge--${project.status}`]">
            {{ project.status.replace('_', ' ') }}
          </span>
        </div>
        <p v-if="project.tagline" class="project-card__tagline">{{ project.tagline }}</p>
        <div v-if="project.tech_stack?.length" class="project-card__tech">
          <span v-for="tech in project.tech_stack" :key="tech" class="tech-tag">{{ tech }}</span>
        </div>
        <span class="project-card__arrow">View project →</span>
      </div>
    </RouterLink>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import ImageWithPlaceholder from '@/components/ImageWithPlaceholder.vue'
import StarPattern from '@/components/public/StarPattern.vue'

const props = defineProps({
  project: {
    type: Object,
    required: true,
  },
  index: {
    type: Number,
    default: undefined,
  },
})

const formattedIndex = computed(() => {
  if (props.index === undefined) {
    return ''
  }
  return String(props.index + 1).padStart(2, '0')
})
</script>
