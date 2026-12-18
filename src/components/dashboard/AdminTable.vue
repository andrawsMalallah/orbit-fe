<template>
  <div class="admin-table-wrap">
    <table class="admin-table">
      <thead>
        <tr>
          <th
            v-for="column in columns"
            :key="column.key"
            :class="column.cellClass"
          >
            {{ column.label }}
          </th>
          <th v-if="$slots.actions" class="admin-table__col--actions">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="!items.length">
          <td :colspan="columns.length + ($slots.actions ? 1 : 0)" class="empty-text">
            No items found.
          </td>
        </tr>
        <tr v-for="item in items" v-else :key="item.id">
          <td
            v-for="column in columns"
            :key="column.key"
            :class="cellClass(column)"
            :data-label="column.label"
          >
            <slot :name="`cell-${column.key}`" :item="item">
              {{ formatCell(item, column) }}
            </slot>
          </td>
          <td
            v-if="$slots.actions"
            class="admin-table__col--actions"
            data-label="Actions"
          >
            <div class="admin-table__actions">
              <slot name="actions" :item="item" />
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({
  columns: {
    type: Array,
    required: true,
  },
  items: {
    type: Array,
    default: () => [],
  },
})

function formatCell(item, column) {
  const value = item[column.key]

  if (column.formatter) {
    return column.formatter(value, item)
  }

  if (Array.isArray(value)) {
    return value.join(', ')
  }

  if (typeof value === 'boolean') {
    return value ? 'Yes' : 'No'
  }

  return value ?? '—'
}

function cellClass(column) {
  return [
    column.cellClass,
    column.stackOnMobile ? 'admin-table__cell--stack' : undefined,
  ]
}
</script>
