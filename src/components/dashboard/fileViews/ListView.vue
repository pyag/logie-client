<script setup lang="ts">
import { CirclePlay, File, FileText, Folder, Image } from 'lucide-vue-next';

import { FileEntry } from '@/api/file';
import Link from '@/components/Link.vue';
import { isRoot } from '@/logic/fpath';

const props = defineProps<{
    files: {
        header: string[],
        data: FileEntry[]
    }
}>();

function formatModifiedDate(dateString: string): string {
    const parsed = new Date(dateString);
    if (Number.isNaN(parsed.getTime())) {
        return dateString;
    }

    return parsed.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
    });
}
</script>

<template>
    <div class="rounded-lg p-2 bg-app-surface-subtle overflow-hidden">
        <table class="min-w-full table-fixed border-collapse rounded-lg">
            <thead class="bg-app-accent-subtle border-none">
                <tr>
                    <th class="text-left text-sm uppercase tracking-wider text-app-text-muted py-1.5 px-2 w-[40%]">{{ files.header[0] }}</th>
                    <th class="text-left text-sm uppercase tracking-wider text-app-text-muted py-1.5 px-2 w-[15%]">{{ files.header[1] }}</th>
                    <th class="text-left text-sm uppercase tracking-wider text-app-text-muted py-1.5 px-2 w-[15%]">{{ files.header[2] }}</th>
                    <th class="text-left text-sm uppercase tracking-wider text-app-text-muted py-1.5 px-2 w-[30%]">{{ files.header[3] }}</th>
                    <th class="text-left text-sm uppercase tracking-wider text-app-text-muted py-1.5 px-2 w-[15%]">Actions</th>
                </tr>
            </thead>

            <tbody class="divide-y divide-app-border">
                <tr v-if="!isRoot()" @click="$emit('goBackFolder')" class="cursor-pointer even:bg-app-accent-soft hover:bg-app-row-hover transition-colors rounded! border-none">
                    <td class="py-1.5 px-2 italic text-app-text-secondary" colspan="5">
                        <span class="text-lg font-extrabold">..</span>
                    </td>
                </tr>
                <tr v-if="!files.data || files.data.length === 0">
                    <td class="py-4 px-2 italic text-center text-app-text-secondary bg-app-empty-state" colspan="5">No files found.</td>
                </tr>
                <tr v-else v-for="file in files.data" :key="file.name" :class="[{ 'opacity-95': file.hidden }, 'even:bg-app-accent-soft', 'hover:bg-app-row-hover', 'transition-colors', 'rounded!', 'border-none']">
                    <td class="py-1.5 px-2 overflow-hidden whitespace-nowrap text-ellipsis" :title="file.name">
                        <span v-if="file.type == 'folder'" :class="file.hidden ? 'text-app-text-primary' : ''">
                            <Link @click="$emit('goToFolder', file.file_id, file.name)" class="flex items-center gap-x-2 hover:bg-app-accent-subtle! px-0!">
                                <Folder v-if="file.type === 'folder'" class="text-app-file-folder fill-app-file-folder-fill" :stroke-width="1.5" />
                                {{ file.name }}
                            </Link>
                        </span>
                        <span v-else class="text-app-text-primary flex items-center gap-x-2">
                            <CirclePlay v-if="file.type === 'video'" class="text-app-file-video fill-app-file-video/15" :stroke-width="1.5" />
                            <Image v-else-if="file.type === 'image'" class="text-app-file-image fill-app-file-image/10" :stroke-width="1.5" />
                            <FileText v-else-if="file.type === 'pdf'" class="text-app-file-pdf fill-app-file-pdf/10" :stroke-width="1.5" />
                            <File v-else :stroke-width="1.5" />
                            <Link class="hover:underline" extra-classes="text-app-text-primary! font-normal!" @click="$emit('view', file.file_id)">{{ file.name }}</Link>
                            <span v-if="file.hidden" class="ml-2 inline-flex items-center rounded-full bg-app-surface-control px-2 py-0.5 text-xs font-medium text-app-warning">Hidden</span>
                        </span>
                    </td>
                    <td class="py-1.5 px-2 text-base">{{ file.type }}</td>
                    <td v-if="file.type != 'folder'" class="py-1.5 px-2 text-base">{{ file.size }}</td>
                    <td v-else><!-- Folders does not have a accumulated size yet --></td>
                    <td class="py-1.5 px-2 text-base">{{ formatModifiedDate(file.modified) }}</td>
                    <td v-if="file.type != 'folder'" class="py-1.5 px-2 text-base flex">
                        <Link class="text-app-text-secondary" @click="$emit('view', file.file_id)">View</Link>
                        <Link class="text-app-accent-strong" @click="$emit('download', file.file_id, file.name)">Download</Link>
                        <Link class="ml-4 text-app-success" @click="file.hidden ? $emit('unhide', file.file_id) : $emit('hide', file.file_id)">{{ file.hidden ? 'Unhide' : 'Hide' }}</Link>
                        <Link class="ml-4 text-app-danger" @click="$emit('delete', file.file_id)">Delete</Link>
                    </td>
                    <td v-else class="py-1.5 px-2 text-base flex">
                        <!-- Empty since folder does not have actions at the moment -->
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<style scoped>
</style>
