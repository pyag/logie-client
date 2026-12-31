<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { Search } from 'lucide-vue-next';
import { useUserStore } from '../../stores/user';
import Input from '../Input.vue';
import Button from '../Button.vue';
import UserOptions from './UserOptions.vue'

const userStore = useUserStore();
const router = useRouter();
const searchQuery = ref('');

const submitSearch = () => {
    const query = searchQuery.value.trim();
    if (!query) {
        return;
    }
    router.push({ name: 'search', query: { name: query } });
};
</script>

<template>
    <div class="bg-app-surface-muted w-full flex flex-wrap items-center h-fit gap-x-14 gap-y-3">
        <div class="pl-6 p-3 content-center order-1">
            <h1 class="text-xl font-bold">
                {{ userStore.currentUser?.locker_name }}
            </h1>
        </div>
        <div class="-mt-6 md:mt-0 order-3 w-full p-3 md:order-2 md:w-1/3 md:content-center">
            <Input
                v-model:modelValue="searchQuery"
                @keydown.enter="submitSearch"
                extra-div-classes="rounded-full! focus-within:ring-app-accent-subtle! border-app-border-strong! border!"
                extra-input-classes="pl-5"
                placeholder="Search other locker...">
                <Button
                    @click="submitSearch"
                    extra-classes="!border-none !text-app-text-primary !bg-app-surface-control hover:!bg-app-surface-hover !rounded-full !bg-none">
                    <Search class="h-5 w-5" />
                </Button>
            </Input>
        </div>
        <div class="order-2 ml-auto mr-3 p-3 md:order-3">
            <UserOptions @logout="$emit('logout')" />
        </div>
    </div>
</template>

<style scoped>
</style>
