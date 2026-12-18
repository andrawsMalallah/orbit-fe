<template>
  <div>
    <header class="dashboard-header">
      <h1 class="dashboard-header__title">Messages</h1>
      <p class="dashboard-header__subtitle">Contact form submissions</p>
    </header>

    <LoadState :state="loadState" loading-text="Loading messages">
      <p v-if="!messages.length" class="empty-text">No messages yet.</p>
      <MessageCard
        v-for="message in messages"
        :key="message.id"
        :message="message"
        :busy="busyMessageId === message.id"
        @open="openMessage"
        @toggle-read="toggleRead"
        @delete="deleteMessage"
      />

      <template #outline>
        <div v-for="card in 3" :key="card" class="message-item"><OutlineText title :lines="3" /></div>
      </template>
    </LoadState>

    <AdminPagination :meta="paginationMeta" @page-change="changePage" />

    <MessageDialog
      v-if="openedMessage"
      :message="openedMessage"
      :busy="busyMessageId === openedMessage.id"
      :error="dialogError"
      @close="openedMessage = null"
      @toggle-read="toggleReadFromDialog"
    />
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { messagesService } from '@/services/messages.service'
import { useMessagesStore } from '@/stores/messages'
import { useNotificationsStore } from '@/stores/notifications'
import { askToConfirm } from '@/composables/useConfirm'
import { useLoader } from '@/composables/useLoader'
import { describeRequestError } from '@/utils/requestErrors'
import LoadState from '@/components/loading/LoadState.vue'
import OutlineText from '@/components/loading/OutlineText.vue'
import AdminPagination from '@/components/dashboard/AdminPagination.vue'
import MessageCard from '@/components/dashboard/MessageCard.vue'
import MessageDialog from '@/components/dashboard/MessageDialog.vue'

const messagesStore = useMessagesStore()
const notificationsStore = useNotificationsStore()

const messages = ref([])
// The open pop-up covers the notifications, so it shows its own errors.
const dialogError = ref('')
const busyMessageId = ref(null)
const openedMessage = ref(null)
const currentPage = ref(1)
const paginationMeta = ref(null)

async function fetchMessages() {
  const result = await messagesService.getAdminList(currentPage.value)
  messages.value = result.items
  paginationMeta.value = result.meta
  messagesStore.unreadCount = result.unreadCount

  // Deleting the last message of the last page leaves that page empty.
  if (result.meta && result.meta.last_page > 0 && currentPage.value > result.meta.last_page) {
    currentPage.value = result.meta.last_page
    await fetchMessages()
  }
}

const loadState = reactive(useLoader(fetchMessages, 'The messages could not be loaded.'))

function changePage(page) {
  currentPage.value = page
  loadState.load()
}

function showActionError(error, fallbackMessage) {
  const message = describeRequestError(error, fallbackMessage)

  if (openedMessage.value) {
    dialogError.value = message
  } else {
    notificationsStore.error(message)
  }
}

async function setRead(message, isRead) {
  busyMessageId.value = message.id
  dialogError.value = ''

  try {
    const updated = await messagesService.setRead(message.id, isRead)
    Object.assign(message, updated)
    messagesStore.refreshUnreadCount()
    return true
  } catch (error) {
    showActionError(error, 'The message could not be updated.')
    return false
  } finally {
    busyMessageId.value = null
  }
}

async function toggleRead(message) {
  const isRead = !message.is_read
  const wasSaved = await setRead(message, isRead)

  if (wasSaved) {
    notificationsStore.success(isRead ? 'Marked as read.' : 'Marked as unread.')
  }

  return wasSaved
}

function openMessage(message) {
  dialogError.value = ''
  openedMessage.value = message

  if (!message.is_read) {
    setRead(message, true)
  }
}

async function toggleReadFromDialog(message) {
  const wasSaved = await toggleRead(message)

  // Marked to come back to later, so there is nothing more to do in the pop-up.
  if (wasSaved && !message.is_read) {
    openedMessage.value = null
  }
}

async function deleteMessage(message) {
  const isConfirmed = await askToConfirm({
    title: `Delete the message from ${message.name}?`,
    message: "This can't be undone.",
    confirmText: 'Delete message',
    cancelText: 'Keep it',
    isDangerous: true,
  })

  if (!isConfirmed) {
    return
  }

  busyMessageId.value = message.id

  try {
    await messagesService.remove(message.id)
    notificationsStore.success('Message deleted.')
    await loadState.load()
  } catch (error) {
    showActionError(error, 'The message could not be deleted.')
  } finally {
    busyMessageId.value = null
  }
}

onMounted(loadState.load)
</script>
