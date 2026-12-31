<script setup lang="ts">
import { CirclePlay, Download, Eye, File, FileText, Folder, Image } from 'lucide-vue-next'

import { FileEntry } from '@/api/file'

const props = defineProps<{
  files: {
    header: string[]
    data: FileEntry[]
  }
  canGoBack: boolean
}>()

const emit = defineEmits<{
  (e: 'view', fileId: string): void
  (e: 'download', fileId: string, fileName: string): void
  (e: 'goToFolder', fileId: string, fileName: string): void
  (e: 'back'): void
}>()

function getTypeIcon(type: string) {
  switch (type) {
    case 'folder':
      return Folder
    case 'video':
      return CirclePlay
    case 'image':
      return Image
    case 'pdf':
      return FileText
    default:
      return File
  }
}

function getTypeClasses(type: string) {
  switch (type) {
    case 'folder':
      return 'text-app-file-folder fill-app-file-folder-fill'
    case 'video':
      return 'text-app-file-video fill-app-file-video/15'
    case 'image':
      return 'text-app-file-image fill-app-file-image/10'
    case 'pdf':
      return 'text-app-file-pdf fill-app-file-pdf/10'
    default:
      return 'text-app-file-other fill-app-surface-muted'
  }
}
</script>

<template>
  <div class="bg-app-surface-subtle rounded-xl p-3">
    <button
      v-if="canGoBack"
      type="button"
      class="border-app-border bg-app-surface text-app-text-secondary hover:bg-app-surface-muted mb-3 flex w-full items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium shadow-sm transition"
      @click="emit('back')"
    >
      <span class="text-lg leading-none">..</span>
      Back
    </button>

    <div
      v-if="!files.data || files.data.length === 0"
      class="border-app-border-strong bg-app-surface-muted text-app-text-secondary rounded-lg border border-dashed px-3 py-5 text-center text-sm italic"
    >
      No files found.
    </div>

    <div v-else class="grid grid-cols-2 gap-3 sm:grid-cols-3">
      <div
        v-for="file in files.data"
        :key="file.file_id || file.name"
        class="group border-app-border bg-app-surface rounded-xl border p-2 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
      >
        <div
          class="flex cursor-pointer flex-col items-center justify-center text-center"
          :title="file.name"
          @click="
            file.type === 'folder'
              ? emit('goToFolder', file.file_id, file.name)
              : emit('view', file.file_id)
          "
        >
          <div
            class="bg-app-surface-muted mb-2 flex h-16 w-16 items-center justify-center rounded-2xl"
          >
            <component
              :is="getTypeIcon(file.type)"
              :class="['h-9 w-9', getTypeClasses(file.type)]"
              :stroke-width="1.5"
            />
          </div>

          <div
            class="text-app-text-primary w-full truncate px-1 text-sm font-medium"
            :title="file.name"
          >
            {{ file.name }}
          </div>
          <div
            class="text-app-text-muted mt-1 inline-flex items-center justify-center text-[10px] tracking-wide uppercase"
          >
            <span>{{ file.type }}</span>
            <span
              v-if="file.type !== 'folder'"
              class="text-app-text-subtle mx-1.5 text-base leading-none"
              >•</span
            >
            <span v-if="file.type !== 'folder'">{{ file.size }}</span>
          </div>
        </div>

        <div
          v-if="file.type !== 'folder'"
          class="mt-3 flex flex-wrap items-center justify-center gap-1.5"
        >
          <button
            type="button"
            class="border-app-border bg-app-surface-subtle text-app-text-secondary hover:bg-app-surface-muted inline-flex items-center gap-1 rounded-md border px-1.5 py-1 text-[10px] font-medium transition"
            title="View"
            @click.stop="emit('view', file.file_id)"
          >
            <Eye class="h-3 w-3" />
            <span>View</span>
          </button>
          <button
            type="button"
            class="border-app-accent-subtle bg-app-accent-soft text-app-accent-strong hover:bg-app-accent-subtle inline-flex items-center gap-1 rounded-md border px-1.5 py-1 text-[10px] font-medium transition"
            title="Download"
            @click.stop="emit('download', file.file_id, file.name)"
          >
            <Download class="h-3 w-3" />
            <span>Download</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
