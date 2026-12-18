<template>
  <dialog
    ref="dialogElement"
    class="dialog"
    :aria-labelledby="titleId"
    @close="emit('close')"
    @click="closeOnBackdrop"
  >
    <div class="dialog__panel hud-frame hud-frame--static">
      <slot :title-id="titleId" />
    </div>
  </dialog>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, useId } from 'vue'
import { useBodyScrollLock } from '@/composables/useBodyScrollLock'

// The base of every pop-up window. It is open for as long as it is on the page, so show it with
// v-if and remove it on "close". Give the title the id from the slot.
const emit = defineEmits(['close'])

const titleId = useId()
const dialogElement = ref(null)
const isOpen = ref(false)

useBodyScrollLock(isOpen)

// showModal() keeps keyboard focus inside the pop-up and closes it with Escape.
onMounted(() => {
  dialogElement.value.showModal()
  isOpen.value = true
})

// Closing it first gives the focus back to where it was.
onBeforeUnmount(() => dialogElement.value.close())

// The panel fills the whole pop-up, so a click on the dialog itself is a click outside it.
function closeOnBackdrop(event) {
  if (event.target === dialogElement.value) {
    emit('close')
  }
}
</script>
