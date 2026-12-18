<template>
  <div class="formatted-text">
    <template v-for="(block, index) in blocks" :key="index">
      <h2 v-if="block.type === 'heading'">{{ block.text }}</h2>
      <h3 v-else-if="block.type === 'subheading'">{{ block.text }}</h3>
      <ul v-else-if="block.type === 'bullets'">
        <li v-for="(item, itemIndex) in block.items" :key="itemIndex">{{ item }}</li>
      </ul>
      <ol v-else-if="block.type === 'numbers'" :start="block.start">
        <li v-for="(item, itemIndex) in block.items" :key="itemIndex">{{ item }}</li>
      </ol>
      <p v-else>{{ block.text }}</p>
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { parseFormattedText } from '@/utils/parseFormattedText'

const props = defineProps({
  text: { type: String, required: true },
})

const blocks = computed(() => parseFormattedText(props.text))
</script>
