<template>
  <!-- The key starts a new pop-up for every question. -->
  <BaseDialog
    v-if="question"
    :key="question.title"
    v-slot="{ titleId }"
    role="alertdialog"
    class="dialog--small"
    :aria-describedby="question.message ? messageId : undefined"
    @close="answerQuestion(false)"
  >
    <h2 :id="titleId" class="dialog__title">{{ question.title }}</h2>
    <p v-if="question.message" :id="messageId" class="dialog__text">{{ question.message }}</p>

    <div class="dialog__actions">
      <!-- Focused first, so pressing Enter by accident changes nothing. -->
      <button type="button" class="btn" autofocus @click="answerQuestion(false)">
        {{ question.cancelText }}
      </button>
      <button
        type="button"
        :class="['btn', question.isDangerous ? 'btn--danger' : 'btn--primary']"
        @click="answerQuestion(true)"
      >
        {{ question.confirmText }}
      </button>
    </div>
  </BaseDialog>
</template>

<script setup>
import { useId, watch } from 'vue'
import { useRoute } from 'vue-router'
import BaseDialog from '@/components/BaseDialog.vue'
import { answerQuestion, useConfirmQuestion } from '@/composables/useConfirm'

// On the page once, in App.vue. Ask with askToConfirm() from useConfirm.js.
const route = useRoute()
const messageId = useId()
const { question } = useConfirmQuestion()

// The page can change by itself, for example when the login expires.
watch(() => route.path, () => answerQuestion(false))
</script>
