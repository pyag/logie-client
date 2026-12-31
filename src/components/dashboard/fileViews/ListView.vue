<script setup lang="ts">
import { CirclePlay, File, FileText, Folder, Image } from 'lucide-vue-next'

import { FileEntry } from '@/api/file'
import Link from '@/components/Link.vue'
import { isRoot } from '@/logic/fpath'

const props = defineProps<{
  files: {
    header: string[]
    data: FileEntry[]
  }
}>()

function formatModifiedDate(dateString: string): string {
  const parsed = new Date(dateString)
  if (Number.isNaN(parsed.getTime())) {
    return dateString
  }

  return parsed.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
}
</script>

<template>
  <div class="bg-app-surface-subtle overflow-hidden rounded-lg p-2">
    <table class="min-w-full table-fixed border-collapse rounded-lg">
      <thead class="bg-app-accent-subtle border-none">
        <tr>
          <th
            class="text-app-text-muted w-[40%] px-2 py-1.5 text-left text-sm tracking-wider uppercase"
          >
            {{ files.header[0] }}
          </th>
          <th
            class="text-app-text-muted w-[15%] px-2 py-1.5 text-left text-sm tracking-wider uppercase"
          >
            {{ files.header[1] }}
          </th>
          <th
            class="text-app-text-muted w-[15%] px-2 py-1.5 text-left text-sm tracking-wider uppercase"
          >
            {{ files.header[2] }}
          </th>
          <th
            class="text-app-text-muted w-[30%] px-2 py-1.5 text-left text-sm tracking-wider uppercase"
          >
            {{ files.header[3] }}
          </th>
          <th
            class="text-app-text-muted w-[15%] px-2 py-1.5 text-left text-sm tracking-wider uppercase"
          >
            Actions
          </th>
        </tr>
      </thead>

      <tbody class="divide-app-border divide-y">
        <tr
          v-if="!isRoot()"
          class="even:bg-app-accent-soft hover:bg-app-row-hover cursor-pointer rounded! border-none transition-colors"
          @click="$emit('goBackFolder')"
        >
          <td class="text-app-text-secondary px-2 py-1.5 italic" colspan="5">
            <span class="text-lg font-extrabold">..</span>
          </td>
        </tr>
        <tr v-if="!files.data || files.data.length === 0">
          <td
            class="text-app-text-secondary bg-app-empty-state px-2 py-4 text-center italic"
            colspan="5"
          >
            No files found.
          </td>
        </tr>
        <tr
          v-for="file in files.data"
          v-else
          :key="file.name"
          :class="[
            { 'opacity-95': file.hidden },
            'even:bg-app-accent-soft',
            'hover:bg-app-row-hover',
            'transition-colors',
            'rounded!',
            'border-none',
          ]"
        >
          <td
            class="overflow-hidden px-2 py-1.5 text-ellipsis whitespace-nowrap"
            :title="file.name"
          >
            <span v-if="file.type == 'folder'" :class="file.hidden ? 'text-app-text-primary' : ''">
              <Link
                class="hover:bg-app-accent-subtle! flex items-center gap-x-2 px-0!"
                @click="$emit('goToFolder', file.file_id, file.name)"
              >
                <Folder
                  v-if="file.type === 'folder'"
                  class="text-app-file-folder fill-app-file-folder-fill"
                  :stroke-width="1.5"
                />
                {{ file.name }}
              </Link>
            </span>
            <span v-else class="text-app-text-primary flex items-center gap-x-2">
              <CirclePlay
                v-if="file.type === 'video'"
                class="text-app-file-video fill-app-file-video/15"
                :stroke-width="1.5"
              />
              <Image
                v-else-if="file.type === 'image'"
                class="text-app-file-image fill-app-file-image/10"
                :stroke-width="1.5"
              />
              <FileText
                v-else-if="file.type === 'pdf'"
                class="text-app-file-pdf fill-app-file-pdf/10"
                :stroke-width="1.5"
              />
              <File v-else :stroke-width="1.5" />
              <Link
                class="hover:underline"
                extra-classes="text-app-text-primary! font-normal!"
                @click="$emit('view', file.file_id)"
                >{{ file.name }}</Link
              >
              <span
                v-if="file.hidden"
                class="bg-app-surface-control text-app-warning ml-2 inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium"
                >Hidden</span
              >
            </span>
          </td>
          <td class="px-2 py-1.5 text-base">{{ file.type }}</td>
          <td v-if="file.type != 'folder'" class="px-2 py-1.5 text-base">{{ file.size }}</td>
          <td v-else><!-- Folders does not have a accumulated size yet --></td>
          <td class="px-2 py-1.5 text-base">{{ formatModifiedDate(file.modified) }}</td>
          <td v-if="file.type != 'folder'" class="flex px-2 py-1.5 text-base">
            <Link class="text-app-text-secondary" @click="$emit('view', file.file_id)">View</Link>
            <Link class="text-app-accent-strong" @click="$emit('download', file.file_id, file.name)"
              >Download</Link
            >
            <Link
              class="text-app-success ml-4"
              @click="file.hidden ? $emit('unhide', file.file_id) : $emit('hide', file.file_id)"
              >{{ file.hidden ? 'Unhide' : 'Hide' }}</Link
            >
            <Link class="text-app-danger ml-4" @click="$emit('delete', file.file_id)">Delete</Link>
          </td>
          <td v-else class="flex px-2 py-1.5 text-base">
            <!-- Empty since folder does not have actions at the moment -->
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped></style>
