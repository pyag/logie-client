<script setup lang="ts">
import { CirclePlay, File, FileText, Folder, Image, ArrowUpLeft, Download, Eye, EyeOff, Trash2 } from 'lucide-vue-next';

import { FileEntry } from '@/api/file';
import { isRoot } from '@/logic/fpath';

const props = defineProps<{
    files: {
        header: string[],
        data: FileEntry[]
    }
}>();

const emit = defineEmits<{
    (e: 'view', fileId: string): void;
    (e: 'download', fileId: string, fileName: string): void;
    (e: 'hide', fileId: string): void;
    (e: 'unhide', fileId: string): void;
    (e: 'delete', fileId: string): void;
    (e: 'goToFolder', fileId: string, fileName: string): void;
    (e: 'goBackFolder'): void;
}>();

function getTypeIcon(type: string) {
    switch (type) {
        case 'folder':
            return Folder;
        case 'video':
            return CirclePlay;
        case 'image':
            return Image;
        case 'pdf':
            return FileText;
        default:
            return File;
    }
}

function getTypeClasses(type: string) {
    switch (type) {
        case 'folder':
            return 'text-app-file-folder fill-app-file-folder-fill';
        case 'video':
            return 'text-app-file-video fill-app-file-video/15';
        case 'image':
            return 'text-app-file-image fill-app-file-image/10';
        case 'pdf':
            return 'text-app-file-pdf fill-app-file-pdf/10';
        default:
            return 'text-app-file-other fill-app-surface-muted';
    }
}
</script>

<template>
    <div class="rounded-xl bg-app-surface-subtle p-3">
        <button
            v-if="!isRoot()"
            type="button"
            class="mb-3 flex w-full items-center justify-center gap-2 rounded-lg border border-app-border bg-app-surface px-3 py-2 text-sm font-medium text-app-text-secondary shadow-sm transition hover:bg-app-surface-muted"
            @click="$emit('goBackFolder')"
        >
            <ArrowUpLeft class="h-4 w-4" />
            Back
        </button>

        <div v-if="!files.data || files.data.length === 0" class="rounded-lg border border-dashed border-app-border-strong bg-app-surface-muted px-3 py-5 text-center text-sm italic text-app-text-secondary">
            No files found.
        </div>

        <div v-else class="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div
                v-for="file in files.data"
                :key="file.file_id || file.name"
                :class="[{ 'opacity-95': file.hidden }, 'group rounded-xl border border-app-border bg-app-surface p-2 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md']"
            >
                <div
                    class="flex cursor-pointer flex-col items-center justify-center text-center"
                    :title="file.name"
                    @click="file.type === 'folder' ? emit('goToFolder', file.file_id, file.name) : emit('view', file.file_id)"
                >
                    <div class="mb-2 flex h-16 w-16 items-center justify-center rounded-2xl bg-app-surface-muted">
                        <component
                            :is="getTypeIcon(file.type)"
                            :class="['h-9 w-9', getTypeClasses(file.type)]"
                            :stroke-width="1.5"
                        />
                    </div>

                    <div class="w-full truncate px-1 text-sm font-medium text-app-text-primary" :title="file.name">
                        {{ file.name }}
                    </div>
                    <div class="mt-1 inline-flex items-center justify-center text-[10px] uppercase tracking-wide text-app-text-muted">
                        <span>{{ file.type }}</span>
                        <span v-if="file.type !== 'folder'" class="mx-1.5 text-base leading-none text-app-text-subtle">•</span>
                        <span v-if="file.type !== 'folder'">{{ file.size }}</span>
                    </div>
                </div>

                <div v-if="file.hidden" class="mt-2 text-center text-[10px] font-semibold uppercase tracking-wide text-app-warning">
                    Hidden
                </div>

                <div v-if="file.type !== 'folder'" class="mt-3 flex flex-wrap items-center justify-center gap-1.5">
                    <button
                        type="button"
                        class="inline-flex items-center gap-1 rounded-md border border-app-border bg-app-surface-subtle px-1.5 py-1 text-[10px] font-medium text-app-text-secondary transition hover:bg-app-surface-muted"
                        @click.stop="emit('view', file.file_id)"
                        title="View"
                    >
                        <Eye class="h-3 w-3" />
                        <span>View</span>
                    </button>
                    <button
                        type="button"
                        class="inline-flex items-center gap-1 rounded-md border border-app-accent-subtle bg-app-accent-soft px-1.5 py-1 text-[10px] font-medium text-app-accent-strong transition hover:bg-app-accent-subtle"
                        @click.stop="emit('download', file.file_id, file.name)"
                        title="Download"
                    >
                        <Download class="h-3 w-3" />
                        <span>Download</span>
                    </button>
                    <button
                        type="button"
                        :class="file.hidden ? 'border-app-success-border bg-app-success-soft text-app-success hover:bg-app-surface-muted' : 'border-app-warning-border bg-app-warning-soft text-app-warning hover:bg-app-surface-hover'"
                        class="inline-flex items-center gap-1 rounded-md border px-1.5 py-1 text-[10px] font-medium transition"
                        @click.stop="file.hidden ? emit('unhide', file.file_id) : emit('hide', file.file_id)"
                        :title="file.hidden ? 'Unhide' : 'Hide'"
                    >
                        <component :is="file.hidden ? EyeOff : Eye" class="h-3 w-3" />
                        <span>{{ file.hidden ? 'Unhide' : 'Hide' }}</span>
                    </button>
                    <button
                        type="button"
                        class="inline-flex items-center gap-1 rounded-md border border-app-danger-border bg-app-danger-soft px-1.5 py-1 text-[10px] font-medium text-app-danger-text transition hover:bg-app-danger-border"
                        @click.stop="emit('delete', file.file_id)"
                        title="Delete"
                    >
                        <Trash2 class="h-3 w-3" />
                        <span>Delete</span>
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
</style>