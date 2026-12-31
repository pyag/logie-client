<script setup lang="ts">
// import SideBar from './dashboard/Sidebar.vue'
import MainWindow from './dashboard/MainWindow.vue'

const emit = defineEmits(['logout'])

const handleLogout = () => {
  emit('logout')
}
</script>

<template>
  <div class="flex h-dvh content-stretch overflow-hidden rounded-lg">
    <!-- <SideBar @logout="handleLogout" /> -->
    <main class="flex-1 overflow-auto">
      <MainWindow @logout="handleLogout" />
    </main>
  </div>
  <!-- </div> -->
</template>

<style scoped></style>
