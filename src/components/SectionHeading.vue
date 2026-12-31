<script setup lang="ts">
import Label from './Label.vue';
</script>

<template>
    <div class="flex items-center">
        <hr class="grow border-t border-app-border-strong" />
        <Label class="mx-2 text-app-text-primary! tracking-wider">
            <slot></slot>
        </Label>
        <hr class="grow border-t border-app-border-strong text-sm!" />
    </div>
</template>

<style scoped>
</style>
