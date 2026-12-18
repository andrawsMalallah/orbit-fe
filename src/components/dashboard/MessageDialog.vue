<template>
  <BaseDialog v-slot="{ titleId }" @close="emit('close')">
    <header class="message-dialog__header">
      <div>
        <h2 :id="titleId" class="dialog__title">
          {{ message.subject || `Message from ${message.name}` }}
        </h2>
        <p class="message-item__meta">{{ message.name }} — {{ message.email }}</p>
        <p class="message-item__meta">{{ formatDateTime(message.created_at) }}</p>
      </div>
      <button type="button" class="btn btn--small" @click="emit('close')">Close</button>
    </header>

    <p class="message-dialog__body" tabindex="0">{{ message.body }}</p>

    <p v-if="error" class="form-error" role="alert">{{ error }}</p>

    <div class="admin-table__actions">
      <button
        type="button"
        class="btn btn--small"
        :disabled="busy"
        @click="emit('toggle-read', message)"
      >
        {{ message.is_read ? 'Mark unread' : 'Mark read' }}
      </button>
    </div>
  </BaseDialog>
</template>

<script setup>
import { formatDateTime } from '@/utils/dates'
import BaseDialog from '@/components/BaseDialog.vue'

defineProps({
  message: { type: Object, required: true },
  busy: { type: Boolean, default: false },
  error: { type: String, default: '' },
})

const emit = defineEmits(['close', 'toggle-read'])
</script>
