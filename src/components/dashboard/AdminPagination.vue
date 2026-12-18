<template>
  <nav
    v-if="meta && meta.last_page > 1"
    class="admin-pagination"
    aria-label="Pagination"
  >
    <button
      type="button"
      class="btn btn--small"
      :disabled="meta.current_page <= 1"
      @click="emitPage(meta.current_page - 1)"
    >
      Previous
    </button>

    <span class="admin-pagination__status">
      Page {{ meta.current_page }} of {{ meta.last_page }}
    </span>

    <button
      type="button"
      class="btn btn--small"
      :disabled="meta.current_page >= meta.last_page"
      @click="emitPage(meta.current_page + 1)"
    >
      Next
    </button>
  </nav>
</template>

<script setup>
defineProps({
  meta: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['page-change'])

function emitPage(page) {
  emit('page-change', page)
}
</script>
