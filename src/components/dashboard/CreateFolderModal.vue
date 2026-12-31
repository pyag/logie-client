<script setup lang="ts">
import { Ref, ref } from 'vue'

import Button from '@/components/Button.vue'
import Modal from '@/components/Modal.vue'

interface Props {
  showModal: boolean
}

const props = defineProps<Props>()
const emit = defineEmits(['close', 'refresh', 'createFolder'])

const folderName: Ref = ref('')
const errorMessage: Ref = ref('')

function createFolder() {
  if (folderName.value.trim() === '') {
    errorMessage.value = 'Folder name cannot be empty.'
    return
  }

  emit('createFolder', folderName.value)
  folderName.value = ''
  errorMessage.value = ''
}
</script>

<template>
  <Teleport to="body">
    <Modal v-if="showModal" modal-title="Create New Folder" @close="$emit('close')">
      <div class="flex flex-col gap-4">
        <input
          v-model="folderName"
          type="text"
          placeholder="Folder Name"
          class="border-app-border-strong focus:ring-app-accent w-full rounded-md border p-2 focus:ring-2 focus:outline-none"
        />
        <div v-if="folderName.trim() === ''" class="text-app-danger text-sm">
          {{ errorMessage }}
        </div>
        <Button class="self-end" @click="createFolder">Create</Button>
      </div>
    </Modal>
  </Teleport>
</template>

<style scoped></style>
