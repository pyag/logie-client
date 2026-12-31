<script setup lang="ts">
import Label from './Label.vue'
</script>

<template>
  <div class="flex items-center">
    <hr class="border-app-border-strong grow border-t" />
    <Label class="text-app-text-primary! mx-2 tracking-wider">
      <slot></slot>
    </Label>
    <hr class="border-app-border-strong grow border-t text-sm!" />
  </div>
</template>

<style scoped></style>
