<script setup lang="ts">
import { X } from 'lucide-vue-next'

import Button from '@/components/Button.vue'
import Modal from '@/components/Modal.vue'
import type { UploadItem } from '@/types/uploadTypes'

interface Props {
  showModal: boolean
  uploadItems: UploadItem[]
  uploading: boolean
}

const props = defineProps<Props>()
const emit = defineEmits(['close', 'upload', 'remove-file', 'clear'])

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B'

  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

function removeItem(id: string) {
  emit('remove-file', id)
}

function clearAllFiles() {
  emit('clear')
}

function uploadAll() {
  emit('upload')
}
</script>

<template>
  <Teleport to="body">
    <Modal v-if="showModal" modal-title="Selected Files" @close="$emit('close')">
      <div class="flex h-[min(32rem,75vh)] w-[calc(100vw-2rem)] max-w-130 min-w-0 flex-col">
        <div class="min-w-0 flex-1 overflow-y-auto">
          <div class="w-full min-w-0 space-y-2">
            <div v-if="uploadItems.length === 0" class="text-app-text-muted">No files selected</div>
            <ul v-else class="w-full min-w-0 space-y-1">
              <li
                v-for="item in uploadItems"
                :key="item.id"
                class="text-app-text-secondary bg-app-surface-control w-full max-w-full overflow-hidden rounded-md p-2 text-sm"
              >
                <div class="flex min-w-0 items-start justify-between gap-2">
                  <div class="min-w-0 flex-1 overflow-hidden">
                    <div class="truncate font-medium">{{ item.file.name }}</div>
                    <div class="text-app-text-muted text-xs">
                      {{ formatFileSize(item.file.size) }}
                    </div>
                  </div>
                  <button
                    v-if="item.status === 'pending' || item.status === 'error'"
                    class="hover:bg-app-danger-border shrink-0 rounded-md p-1 transition-colors"
                    title="Remove file"
                    @click="removeItem(item.id)"
                  >
                    <X class="text-app-danger h-4 w-4" />
                  </button>
                </div>
                <div class="mt-2">
                  <div class="bg-app-surface-hover h-2 overflow-hidden rounded-full">
                    <div
                      class="bg-app-accent h-full transition-all duration-300"
                      :style="{ width: item.progress + '%' }"
                    />
                  </div>
                  <div class="text-app-text-secondary mt-1 flex justify-between text-xs">
                    <span>
                      {{
                        item.status === 'uploading'
                          ? 'Uploading...'
                          : item.status === 'error'
                            ? 'Error'
                            : item.status === 'done'
                              ? 'Complete'
                              : 'Ready'
                      }}
                    </span>
                    <span>{{ item.progress }}%</span>
                  </div>
                  <div v-if="item.error" class="text-app-danger mt-1 text-xs">
                    {{ item.error }}
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div
          v-if="uploadItems.length > 0"
          class="border-app-border-strong mt-4 flex gap-2 border-t pt-4"
        >
          <Button
            :disabled="uploadItems.length === 0 || uploading"
            extra-classes="flex-1"
            @click="uploadAll"
          >
            Upload All
          </Button>
          <Button
            :disabled="uploading"
            btn-class="text-app-button-label py-2 px-3 rounded-xl cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed !bg-app-danger-action hover:!bg-app-danger-action-hover !bg-none"
            @click="clearAllFiles"
          >
            Clear
          </Button>
        </div>
      </div>
    </Modal>
  </Teleport>
</template>

<style scoped></style>
