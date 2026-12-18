<template>
  <div class="admin-panel">
    <LoadState :state="state">
      <form
        :ref="state.setFormElement"
        novalidate
        @input="state.clearFieldError"
        @submit.prevent="state.submit"
      >
        <slot />

        <p v-if="state.formError" class="form-error" role="alert">{{ state.formError }}</p>

        <div class="content-form__actions">
          <BusyButton class="btn--primary" :busy="state.saving">{{ saveText }}</BusyButton>
        </div>
      </form>

      <template #outline>
        <div v-for="field in 3" :key="field" class="outline-field"></div>
      </template>
    </LoadState>
  </div>
</template>

<script setup>
import BusyButton from '@/components/BusyButton.vue'
import LoadState from '@/components/loading/LoadState.vue'

defineProps({
  // What useContentForm returns.
  state: { type: Object, required: true },
  saveText: { type: String, default: 'Save changes' },
})
</script>
