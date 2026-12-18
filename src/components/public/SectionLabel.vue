<template>
  <div v-if="text" class="section-label">
    <span v-if="code" class="section-label__code">{{ code }}</span>
    <span>{{ name }}</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const SEPARATOR = ' / '

const props = defineProps({
  // The part before " / " gets its own color, as in "SYS.01 / Selected work".
  text: { type: String, default: '' },
})

const separatorIndex = computed(() => props.text.indexOf(SEPARATOR))
const code = computed(() => props.text.slice(0, Math.max(separatorIndex.value, 0)))
const name = computed(() =>
  separatorIndex.value < 0 ? props.text : props.text.slice(separatorIndex.value + SEPARATOR.length),
)
</script>
