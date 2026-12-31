<script setup lang="ts">
import FileView from './FileView.vue'
import NavBar from './NavBar.vue'
// import ToolBar from './ToolBar.vue'
</script>

<template>
  <div class="bg-app-surface flex h-full flex-col items-stretch">
    <NavBar @logout="$emit('logout')" />
    <!-- <ToolBar /> -->
    <FileView />
  </div>
</template>

<style scoped></style>
