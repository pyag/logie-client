<script setup lang="ts">
import { ref, watch, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { Search } from 'lucide-vue-next';
import Input from '@/components/Input.vue';
import Button from '@/components/Button.vue';
import Link from '@/components/Link.vue';
import SearchHeader from '@/components/search/SearchHeader.vue';
import { searchLockers, LockerSearchItem } from '@/api/user';

const props = defineProps<{ searchText: string }>();
const router = useRouter();
const query = ref(props.searchText ?? '');
const results = ref<LockerSearchItem[]>([]);
const loading = ref(false);
const errorMessage = ref('');
const lastSearchQuery = ref('');

const performSearch = async (text: string) => {
    const trimmed = text.trim();
    results.value = [];
    errorMessage.value = '';

    if (!trimmed) {
        lastSearchQuery.value = '';
        errorMessage.value = 'No search text provided.';
        return;
    }

    loading.value = true;

    try {
        const response = await searchLockers(trimmed);
        if (!response.success) {
            errorMessage.value = response.message || 'Search failed. Please try again.';
            lastSearchQuery.value = '';
            return;
        }

        results.value = response.data.lockers;
        lastSearchQuery.value = trimmed;

        if (!results.value.length) {
            errorMessage.value = `No lockers found for "${trimmed}".`;
        }
    } catch (error) {
        errorMessage.value = 'Search failed. Please try again.';
        lastSearchQuery.value = '';
        console.error(error);
    } finally {
        loading.value = false;
    }
};

const handleSubmit = () => {
    router.push({ name: 'search', query: { name: query.value } });
};

const openLockerFiles = (lockerName: string, lockerId: string, rootId: string) => {
    if (!lockerId || !rootId) {
        console.error('Missing locker ID or root ID');
        return;
    }
    
    router.push({
        name: 'publicLocker',
        params: { lockername: lockerName },
        query: { uid: lockerId, pid: rootId },
    });
};

onMounted(() => {
    if (query.value.trim()) {
        performSearch(query.value);
    } else {
        errorMessage.value = 'No search text provided.';
    }
});

watch(
    () => props.searchText,
    (newValue) => {
        query.value = newValue ?? '';
        if (query.value.trim()) {
            performSearch(query.value);
        } else {
            results.value = [];
            lastSearchQuery.value = '';
            errorMessage.value = 'No search text provided.';
        }
    }
);
</script>

<template>
    <SearchHeader />
    <div class="min-h-[80vh] px-6 py-8">
        <div class="max-w-5xl mx-auto space-y-6">
            <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                    <h1 class="text-3xl font-bold">Search lockers</h1>
                    <p class="text-sm text-app-text-secondary mt-2">Search by locker name and get exact or related matches.</p>
                </div>
            </div>

            <div class="flex flex-col gap-3 md:flex-row md:items-center">
                <Input
                    v-model:modelValue="query"
                    @keydown.enter="handleSubmit"
                    :extra-div-classes="`!rounded-full w-full md:w-3/4 max-w-3xl focus-within:ring-app-border-strong`"
                    :extra-input-classes="`!py-2 !px-4`"
                    placeholder="Search lockers by name...">
                    <Button
                        @click="handleSubmit"
                        extra-classes="!border-none !text-app-text-primary !bg-app-surface-control hover:!bg-app-surface-hover !rounded-full !bg-none">
                        <Search class="h-5 w-5" />
                    </Button>
                </Input>
            </div>

            <div class="space-y-4">
                <div v-if="loading" class="rounded-3xl border border-app-border bg-app-surface p-6 shadow-sm">
                    <p class="text-app-text-muted">Searching...</p>
                </div>

                <div v-else-if="errorMessage" class="rounded-3xl border border-app-border bg-app-surface p-6 shadow-sm">
                    <p class="text-app-text-primary font-semibold">{{ errorMessage }}</p>
                    <p v-if="!query.trim()" class="text-sm text-app-text-muted mt-2">Enter a locker name above and press Enter or click the search icon.</p>
                </div>

                <div v-else-if="results.length" class="rounded-3xl border border-app-border bg-app-surface p-6 shadow-sm">
                    <p class="text-app-text-primary font-semibold">Results for "{{ lastSearchQuery }}"</p>
                    <ul class="mt-4 space-y-3">
                        <li
                            v-for="locker in results"
                            :key="locker.uid"
                            class="rounded-2xl border border-app-accent-subtle bg-app-accent-soft transition hover:border-app-accent-subtle hover:bg-app-accent-subtle">
                            <Link
                                @click.prevent="openLockerFiles(locker.name, locker.uid, locker.root_id)"
                                clazz="block w-full h-full text-inherit no-underline"
                                extraClasses="flex items-center gap-x-3 p-4">
                                <p class="font-medium text-lg text-app-text-primary">{{ locker.name }}</p>
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
</style>
