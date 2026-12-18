<template>
  <article :class="['message-item', { 'message-item--unread': !message.is_read }]">
    <div class="message-item__header">
      <div>
        <strong>{{ message.name }}</strong>
        <span class="message-item__meta"> — {{ message.email }}</span>
      </div>
      <div class="admin-table__actions">
        <button
          type="button"
          class="btn btn--small"
          :disabled="busy"
          @click="emit('toggle-read', message)"
        >
          {{ message.is_read ? 'Mark unread' : 'Mark read' }}
        </button>
        <button
          type="button"
          class="btn btn--small btn--danger"
          :disabled="busy"
          @click="emit('delete', message)"
        >
          Delete
        </button>
      </div>
    </div>

    <p v-if="message.subject" class="message-item__subject">
      <strong>Subject:</strong> {{ message.subject }}
    </p>
    <p ref="previewElement" class="message-item__preview">{{ message.body }}</p>
    <button
      v-if="isShortened"
      type="button"
      class="btn btn--small message-item__read-more"
      :aria-label="`Read the full message from ${message.name}`"
      @click="emit('open', message)"
    >
      Read more
    </button>
    <p class="message-item__meta">{{ formatDateTime(message.created_at) }}</p>
  </article>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { formatDateTime } from '@/utils/dates'

defineProps({
  message: { type: Object, required: true },
  busy: { type: Boolean, default: false },
})

const emit = defineEmits(['open', 'toggle-read', 'delete'])

const previewElement = ref(null)
const isShortened = ref(false)
let resizeObserver = null

// CSS cuts the text after three lines, and how much fits depends on the screen width,
// so "Read more" is shown only when some text is really hidden.
function measurePreview() {
  const element = previewElement.value
  isShortened.value = Boolean(element) && element.scrollHeight > element.clientHeight + 1
}

onMounted(() => {
  measurePreview()
  resizeObserver = new ResizeObserver(measurePreview)
  resizeObserver.observe(previewElement.value)
})

onBeforeUnmount(() => resizeObserver?.disconnect())
</script>
