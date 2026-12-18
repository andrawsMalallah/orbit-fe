<template>
  <ContentForm :state="contentForm">
    <OrderedRows
      v-model="form.menu"
      title="Menu links"
      hint="Change the names and the order. Page addresses stay the same. To hide About or Contact, turn the page off in its own section."
      @rows-changed="contentForm.clearErrors"
    >
      <template #default="{ row, index }">
        <TextField
          v-model="row.label"
          :name="`menu.${index}.label`"
          :label="`Name for ${row.defaultLabel}`"
          :error="contentForm.fieldErrors[`menu.${index}.label`]"
          :placeholder="row.defaultLabel"
          maxlength="30"
        />
      </template>
    </OrderedRows>
  </ContentForm>
</template>

<script setup>
import { reactive } from 'vue'
import { settingsService } from '@/services/settings.service'
import { useContentForm } from '@/composables/useContentForm'
import { resolveMenu } from '@/utils/siteDefaults'
import ContentForm from '@/components/dashboard/ContentForm.vue'
import OrderedRows from '@/components/dashboard/OrderedRows.vue'
import TextField from '@/components/dashboard/TextField.vue'

function readValues(settings) {
  const menu = resolveMenu(settings.menu).map(({ page, customLabel, defaultLabel }) => ({
    page,
    defaultLabel,
    label: customLabel,
  }))

  return { menu }
}

const form = reactive(readValues({}))

const contentForm = useContentForm({
  form,
  load: async () => readValues(await settingsService.getAdmin()),
  save: async () => {
    const menu = form.menu.map(({ page, label }) => ({ page, label }))
    return readValues(await settingsService.update({ menu }))
  },
  savedMessage: 'Menu saved.',
})
</script>
