<template>
  <div class="admin-panel">
    <!-- Outside LoadState, so the box is already named while it loads. -->
    <h2 v-if="title" class="admin-panel__title">{{ title }}</h2>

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
  // Heading inside the box, for pages that show more than one of these forms.
  title: { type: String, default: '' },
  saveText: { type: String, default: 'Save changes' },
})
</script>
