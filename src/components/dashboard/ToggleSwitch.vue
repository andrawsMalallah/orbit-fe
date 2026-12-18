<template>
  <button
    type="button"
    role="switch"
    class="hud-toggle"
    :class="{ 'hud-toggle--on': modelValue }"
    :aria-checked="modelValue"
    :aria-label="label"
    :disabled="disabled"
    @click="$emit('update:modelValue', !modelValue)"
  >
    <span class="hud-toggle__track" aria-hidden="true">
      <span class="hud-toggle__thumb"></span>
    </span>
  </button>
</template>

<script setup>
defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  label: {
    type: String,
    default: 'Toggle',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['update:modelValue'])
</script>
