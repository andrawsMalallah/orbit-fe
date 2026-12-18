<template>
  <div class="switch-field">
    <ToggleSwitch v-model="isOn" :label="label" />
    <div>
      <!-- The switch itself already has this name for screen readers. -->
      <span class="switch-field__label" aria-hidden="true" @click="isOn = !isOn">{{ label }}</span>
      <p v-if="hint" class="form-hint switch-field__hint">{{ hint }}</p>
    </div>
  </div>
</template>

<script setup>
import ToggleSwitch from '@/components/dashboard/ToggleSwitch.vue'

const isOn = defineModel({ type: Boolean, required: true })

defineProps({
  label: { type: String, required: true },
  hint: { type: String, default: '' },
})
</script>
