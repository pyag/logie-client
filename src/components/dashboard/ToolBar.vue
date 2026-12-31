<script setup lang="ts">
import { ArrowLeft, ArrowRight } from 'lucide-vue-next';
import BaseButton from '../BaseButton.vue';
import Label from '../Label.vue';

const arrowStyle = 'w-7 h-7 bg-app-surface text-app-text-secondary hover:border hover:border-app-border-strong active:bg-app-surface-hover rounded-full';

</script>

<template>
    <div class="flex gap-x-5 bg-app-surface-control py-1 px-4 items-center">
        <div class="flex gap-x-1 px-1 py-1 rounded-lg">
            <BaseButton><ArrowLeft :class="arrowStyle" /></BaseButton>
            <BaseButton><ArrowRight :class="arrowStyle"/></BaseButton>
        </div>
        <Label extra-classes="text-base! font-medium! text-app-text-muted!">
            Home <!-- temporary, need to change with actual locker name and path -->
        </Label>
    </div>
</template>

<style scoped>
</style>
