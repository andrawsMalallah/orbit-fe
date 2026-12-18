<template>
  <div>
    <header class="dashboard-header">
      <h1 class="dashboard-header__title">Projects</h1>
      <p class="dashboard-header__subtitle">Manage Orbit projects</p>
    </header>

    <div ref="formPanel" class="admin-panel project-form-panel">
      <h2 class="admin-panel__title">{{ editingId ? 'Edit Project' : 'New Project' }}</h2>
      <form ref="formElement" novalidate @input="clearFieldError" @submit.prevent="handleSave">
        <div class="admin-form-grid">
          <FormField
            id="project-name"
            name="name"
            label="Name"
            :error="fieldErrors.name"
            v-slot="{ fieldAttrs }"
          >
            <input v-bind="fieldAttrs" v-model="form.name" type="text" class="form-input" required />
          </FormField>
          <FormField
            id="project-slug"
            name="slug"
            label="Slug"
            :error="fieldErrors.slug"
            hint="Lowercase letters, numbers and hyphens, for example my-project."
            v-slot="{ fieldAttrs }"
          >
            <input
              v-bind="fieldAttrs"
              v-model="form.slug"
              type="text"
              class="form-input"
              required
            />
          </FormField>
          <FormField
            id="project-tagline"
            name="tagline"
            label="Tagline"
            :error="fieldErrors.tagline"
            v-slot="{ fieldAttrs }"
          >
            <input v-bind="fieldAttrs" v-model="form.tagline" type="text" class="form-input" />
          </FormField>
          <FormField
            id="project-status"
            name="status"
            label="Status"
            :error="fieldErrors.status"
            v-slot="{ fieldAttrs }"
          >
            <select v-bind="fieldAttrs" v-model="form.status" class="form-select">
              <option value="live">Live</option>
              <option value="in_progress">In Progress</option>
              <option value="archived">Archived</option>
            </select>
          </FormField>
          <FormField
            id="project-sort"
            name="sort_order"
            label="Sort Order"
            :error="fieldErrors.sort_order"
            v-slot="{ fieldAttrs }"
          >
            <input v-bind="fieldAttrs" v-model.number="form.sort_order" type="number" class="form-input" min="0" />
          </FormField>
        </div>

        <FormField
          id="project-description"
          name="description"
          label="Description"
          :error="fieldErrors.description"
          v-slot="{ fieldAttrs }"
        >
          <textarea v-bind="fieldAttrs" v-model="form.description" class="form-textarea" />
        </FormField>

        <FormField
          id="project-full-description"
          name="full_description"
          label="Full Description"
          :error="fieldErrors.full_description"
          hint="Start a line with ## for a heading, - for a list, or 1. for a numbered list. Leave an empty line between paragraphs."
          v-slot="{ fieldAttrs }"
        >
          <textarea v-bind="fieldAttrs" v-model="form.full_description" class="form-textarea" />
        </FormField>

        <div class="admin-form-grid">
          <FormField
            id="project-live-url"
            name="live_url"
            label="Live URL"
            :error="fieldErrors.live_url"
            v-slot="{ fieldAttrs }"
          >
            <input v-bind="fieldAttrs" v-model="form.live_url" type="url" class="form-input" />
          </FormField>
          <FormField
            id="project-repo-url"
            name="repo_url"
            label="Repo URL"
            :error="fieldErrors.repo_url"
            v-slot="{ fieldAttrs }"
          >
            <input v-bind="fieldAttrs" v-model="form.repo_url" type="url" class="form-input" />
          </FormField>
        </div>

        <div class="admin-form-grid">
          <ImageUploader
            :key="`thumbnail-${uploaderKey}`"
            v-model:file="form.thumbnail"
            v-model:removed="form.remove_thumbnail"
            v-model:preparing="preparingImages.thumbnail"
            name="thumbnail"
            label="Thumbnail"
            :saved-url="savedImageUrls.thumbnail"
            :error="fieldErrors.thumbnail"
            @edited="handleImageEdit('thumbnail')"
          />
          <ImageUploader
            :key="`cover_image-${uploaderKey}`"
            v-model:file="form.cover_image"
            v-model:removed="form.remove_cover_image"
            v-model:preparing="preparingImages.cover_image"
            name="cover_image"
            label="Cover Image"
            :saved-url="savedImageUrls.cover_image"
            :error="fieldErrors.cover_image"
            @edited="handleImageEdit('cover_image')"
          />
        </div>

        <FormField
          id="project-tech"
          name="tech_stack"
          label="Tech Stack (comma-separated)"
          :error="fieldErrors.tech_stack"
          v-slot="{ fieldAttrs }"
        >
          <input v-bind="fieldAttrs" v-model="techStackInput" type="text" class="form-input" />
        </FormField>

        <SwitchField
          v-model="form.featured"
          label="Active"
          hint="Visitors only see active projects."
        />

        <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>

        <div class="admin-table__actions">
          <BusyButton class="btn--primary" :busy="saving || isPreparingImage" :busy-text="busyText">
            {{ editingId ? 'Update' : 'Create' }}
          </BusyButton>
          <button v-if="editingId" type="button" class="btn" @click="closeEditor">Cancel</button>
        </div>
      </form>
    </div>

    <LoadState :state="loadState" loading-text="Loading projects">
      <AdminTable :columns="columns" :items="projects">
        <template #cell-featured="{ item }">
          <div class="admin-table__toggle-cell">
            <ToggleSwitch
              :model-value="item.featured"
              :label="`Active: ${item.name}`"
              :disabled="isToggling(item.id)"
              @update:model-value="(value) => toggleActive(item, value)"
            />
          </div>
        </template>

        <template #actions="{ item }">
          <button
            type="button"
            class="btn btn--small"
            :aria-expanded="editingId === item.id"
            @click="toggleEditor(item)"
          >
            {{ editingId === item.id ? 'Close' : 'Edit' }}
          </button>
          <button type="button" class="btn btn--small btn--danger" @click="deleteProject(item)">Delete</button>
        </template>
      </AdminTable>

      <template #outline>
        <div v-for="row in 4" :key="row" class="outline-row"><OutlineText :lines="1" /></div>
      </template>
    </LoadState>

    <AdminPagination :meta="paginationMeta" @page-change="changePage" />
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, reactive, ref } from 'vue'
import { onBeforeRouteLeave } from 'vue-router'
import { projectsService } from '@/services/projects.service'
import { useAuthStore } from '@/stores/auth'
import { useNotificationsStore } from '@/stores/notifications'
import BusyButton from '@/components/BusyButton.vue'
import FormField from '@/components/FormField.vue'
import LoadState from '@/components/loading/LoadState.vue'
import OutlineText from '@/components/loading/OutlineText.vue'
import { askToConfirm } from '@/composables/useConfirm'
import { useFormErrors } from '@/composables/useFormErrors'
import { useLoader } from '@/composables/useLoader'
import { useUnsavedChanges } from '@/composables/useUnsavedChanges'
import { prefersReducedMotion } from '@/composables/useAnimations'
import { describeRequestError } from '@/utils/requestErrors'
import AdminTable from '@/components/dashboard/AdminTable.vue'
import AdminPagination from '@/components/dashboard/AdminPagination.vue'
import ImageUploader from '@/components/dashboard/ImageUploader.vue'
import SwitchField from '@/components/dashboard/SwitchField.vue'
import ToggleSwitch from '@/components/dashboard/ToggleSwitch.vue'

const toggleColumnClass = 'admin-table__col--toggle'

const authStore = useAuthStore()
const notificationsStore = useNotificationsStore()

const projects = ref([])
const saving = ref(false)
const editingId = ref(null)
const formPanel = ref(null)
const formElement = ref(null)
const {
  fieldErrors,
  formError,
  checkFields,
  showServerFieldErrors,
  clearFieldError,
  clearErrors,
} = useFormErrors(formElement)
const uploaderKey = ref(0)
const savedImageUrls = reactive({ thumbnail: '', cover_image: '' })
const preparingImages = reactive({ thumbnail: false, cover_image: false })
const currentPage = ref(1)
const paginationMeta = ref(null)
const toggling = ref(null)

const form = reactive({
  name: '',
  slug: '',
  tagline: '',
  description: '',
  full_description: '',
  tech_stack: [],
  thumbnail: null,
  cover_image: null,
  remove_thumbnail: false,
  remove_cover_image: false,
  live_url: '',
  repo_url: '',
  status: 'live',
  sort_order: 0,
  featured: false,
})

const techStackInput = computed({
  get: () => form.tech_stack.join(', '),
  set: (value) => {
    form.tech_stack = value.split(',').map((t) => t.trim()).filter(Boolean)
  },
})

const columns = [
  { key: 'name', label: 'Name', stackOnMobile: true },
  { key: 'slug', label: 'Slug', stackOnMobile: true },
  { key: 'status', label: 'Status', stackOnMobile: true },
  { key: 'featured', label: 'Active', cellClass: toggleColumnClass },
  { key: 'sort_order', label: 'Order', stackOnMobile: true },
]

const isPreparingImage = computed(() => preparingImages.thumbnail || preparingImages.cover_image)

const busyText = computed(() => {
  if (!saving.value) return 'Preparing image…'
  return form.thumbnail || form.cover_image ? 'Uploading…' : 'Saving…'
})

function isToggling(id) {
  return toggling.value === id
}

async function fetchProjects() {
  const result = await projectsService.getAdminList(currentPage.value)
  projects.value = result.items
  paginationMeta.value = result.meta

  // Deleting the last project of the last page leaves that page empty.
  if (result.meta && result.meta.last_page > 0 && currentPage.value > result.meta.last_page) {
    currentPage.value = result.meta.last_page
    await fetchProjects()
  }
}

const loadState = reactive(useLoader(fetchProjects, 'The projects could not be loaded.'))

function changePage(page) {
  currentPage.value = page
  loadState.load()
}

const { markSaved, hasUnsavedChanges, confirmDiscard } = useUnsavedChanges(() => form)

function handleImageEdit(field) {
  delete fieldErrors[field]
}

function showSavedImages(project) {
  savedImageUrls.thumbnail = project?.thumbnail_url || ''
  savedImageUrls.cover_image = project?.cover_image_url || ''
}

// The new key replaces both uploaders, so nothing from the previous project stays behind.
function resetUploaders(project = null) {
  showSavedImages(project)
  preparingImages.thumbnail = false
  preparingImages.cover_image = false
  uploaderKey.value += 1
}

// After a save, the form stays open and shows the stored pictures instead of the chosen files.
function markImagesSaved(project) {
  showSavedImages(project)
  Object.assign(form, {
    thumbnail: null,
    cover_image: null,
    remove_thumbnail: false,
    remove_cover_image: false,
  })
}

function resetForm() {
  editingId.value = null
  Object.assign(form, {
    name: '',
    slug: '',
    tagline: '',
    description: '',
    full_description: '',
    tech_stack: [],
    thumbnail: null,
    cover_image: null,
    remove_thumbnail: false,
    remove_cover_image: false,
    live_url: '',
    repo_url: '',
    status: 'live',
    sort_order: 0,
    featured: false,
  })
  clearErrors()
  resetUploaders()
  markSaved()
}

async function closeEditor() {
  if (await confirmDiscard()) {
    resetForm()
  }
}

async function toggleEditor(project) {
  if (editingId.value === project.id) {
    closeEditor()
  } else if (await confirmDiscard()) {
    editProject(project)
  }
}

// The form is above the table, so on a long list it would open out of sight.
async function showForm() {
  await nextTick()
  formPanel.value.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  formElement.value.elements.name.focus({ preventScroll: true })
}

function editProject(project) {
  editingId.value = project.id
  Object.assign(form, {
    name: project.name,
    slug: project.slug,
    tagline: project.tagline || '',
    description: project.description || '',
    full_description: project.full_description || '',
    tech_stack: project.tech_stack || [],
    thumbnail: null,
    cover_image: null,
    remove_thumbnail: false,
    remove_cover_image: false,
    live_url: project.live_url || '',
    repo_url: project.repo_url || '',
    status: project.status,
    sort_order: project.sort_order,
    featured: project.featured,
  })
  clearErrors()
  resetUploaders(project)
  markSaved()
  showForm()
}

async function handleSave() {
  if (!checkFields()) {
    return
  }

  saving.value = true

  try {
    if (editingId.value) {
      const savedProject = await projectsService.update(editingId.value, { ...form })
      markImagesSaved(savedProject)
      markSaved()
      notificationsStore.success('Project updated.')
    } else {
      const savedProject = await projectsService.create({ ...form })
      resetForm()
      notificationsStore.success(
        savedProject.featured
          ? 'Project created. Visitors can see it now.'
          : "Project created. It's hidden until you turn on Active.",
      )
    }
    await loadState.load()
  } catch (error) {
    if (!showServerFieldErrors(error)) {
      notificationsStore.error(describeRequestError(error, 'The project could not be saved.'))
    }
  } finally {
    saving.value = false
  }
}

// The switch in the table saves at once, so an open form of the same project has to follow it.
function updateOpenForm(project) {
  if (editingId.value !== project.id) {
    return
  }

  const hadUnsavedChanges = hasUnsavedChanges()
  form.featured = project.featured

  if (!hadUnsavedChanges) {
    markSaved()
  }
}

async function toggleActive(project, value) {
  toggling.value = project.id

  try {
    await projectsService.update(project.id, { featured: value })
    project.featured = value
    updateOpenForm(project)
    notificationsStore.success(
      value ? `Visitors can see ${project.name} now.` : `${project.name} is hidden from visitors.`,
    )
  } catch (error) {
    notificationsStore.error(describeRequestError(error, 'The project could not be changed.'))
  } finally {
    toggling.value = null
  }
}

async function deleteProject(project) {
  const isConfirmed = await askToConfirm({
    title: `Delete "${project.name}"?`,
    message: "The project and its pictures are removed for good. This can't be undone.",
    confirmText: 'Delete project',
    cancelText: 'Keep it',
    isDangerous: true,
  })

  if (!isConfirmed) {
    return
  }

  try {
    await projectsService.remove(project.id)
    if (editingId.value === project.id) {
      resetForm()
    }
    notificationsStore.success('Project deleted.')
    await loadState.load()
  } catch (error) {
    notificationsStore.error(describeRequestError(error, 'The project could not be deleted.'))
  }
}

// After the login ends there is nothing left to save to, so don't hold the owner back.
onBeforeRouteLeave(() => !authStore.isAuthenticated || confirmDiscard())

markSaved()
onMounted(loadState.load)
</script>
