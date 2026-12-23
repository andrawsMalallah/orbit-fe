<template>
  <fieldset class="ordered-rows">
    <legend :class="hideTitle ? 'visually-hidden' : 'form-label'">{{ title }}</legend>
    <p v-if="hint" class="form-hint ordered-rows__hint">{{ hint }}</p>

    <div v-for="(row, index) in rows" :key="index" class="ordered-rows__row">
      <slot :row="row" :index="index" />

      <div class="ordered-rows__actions">
        <button
          type="button"
          class="btn btn--small"
          :disabled="index === 0"
          :aria-label="`Move ${rowName(row)} up`"
          @click="move(index, -1)"
        >
          ↑
        </button>
        <button
          type="button"
          class="btn btn--small"
          :disabled="index === rows.length - 1"
          :aria-label="`Move ${rowName(row)} down`"
          @click="move(index, 1)"
        >
          ↓
        </button>
        <button
          v-if="createRow"
          type="button"
          class="btn btn--small btn--danger"
          :aria-label="`Remove ${rowName(row)}`"
          @click="remove(index)"
        >
          Remove
        </button>
      </div>
    </div>

    <template v-if="createRow">
      <button
        v-if="rows.length < maxRows"
        type="button"
        class="btn btn--small"
        @click="rows.push(createRow())"
      >
        {{ rows.length ? 'Add another' : 'Add' }}
      </button>
      <p v-else class="form-hint">You can add up to {{ maxRows }}.</p>
    </template>
  </fieldset>
</template>

<script setup>
const rows = defineModel({ type: Array, required: true })

defineProps({
  title: { type: String, required: true },
  // For a box whose heading already says it. Screen readers still hear the title.
  hideTitle: { type: Boolean, default: false },
  hint: { type: String, default: '' },
  // Leave this out for a fixed list, where rows can only be reordered.
  createRow: { type: Function, default: null },
  maxRows: { type: Number, default: 10 },
})

// Errors belong to a row's position, so they no longer fit once rows move or disappear.
const emit = defineEmits(['rows-changed'])

function rowName(row) {
  return row.label || row.defaultLabel || 'this row'
}

function move(index, step) {
  const [row] = rows.value.splice(index, 1)
  rows.value.splice(index + step, 0, row)
  emit('rows-changed')
}

function remove(index) {
  rows.value.splice(index, 1)
  emit('rows-changed')
}
</script>
