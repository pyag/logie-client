<script setup lang="ts">
import { ref } from 'vue';
import { LogOut, Settings } from 'lucide-vue-next';

import BaseButton from '../BaseButton.vue';
import SettingsModal from './SettingsModal.vue';

const showSettingModal = ref(false);

const userOptionBaseStyle = "flex items-center gap-x-1 border px-4 py-2 rounded-full font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2";
const settingsStyle = `${userOptionBaseStyle} border-app-settings-border bg-app-settings-surface text-app-settings-text hover:border-app-settings-border-hover hover:bg-app-settings-surface-hover focus-visible:outline-app-accent`;
const logoutStyle = `${userOptionBaseStyle} border-app-danger/35 bg-app-danger-soft text-app-danger-text hover:border-app-danger-strong hover:bg-app-danger-border focus-visible:outline-app-danger`;
</script>

<template>
    <div class="flex gap-x-4">
        <BaseButton :extra-classes="settingsStyle" @click="showSettingModal = true">
            <Settings class="shrink-0" />
            <span class="hidden sm:inline">Settings</span>
        </BaseButton>
        <BaseButton :extra-classes="logoutStyle" @click="$emit('logout')">
            <LogOut class="shrink-0" />
            <span class="hidden sm:inline">Logout</span>
        </BaseButton>
    </div>

    <SettingsModal v-if="showSettingModal" @close="showSettingModal = false" />

</template>

<style scoped>
</style>
