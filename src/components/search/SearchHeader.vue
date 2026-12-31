<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import Button from '@/components/Button.vue'
import FrontPageModal from '@/components/frontpage/FrontPageModal.vue'

const router = useRouter()
const userStore = useUserStore()
const modalRef = ref()
const isLoading = ref(true)

const goToHome = () => {
  router.push({ name: 'home' })
}

const openSignUpModal = () => {
  modalRef.value.openSignUp()
}

const openLoginModal = () => {
  modalRef.value.openLogin()
}

const handleAuthenticated = () => {
  // Refresh user data and router will handle showing dashboard
  userStore.fetchCurrentUser()
}

onMounted(async () => {
  await userStore.fetchCurrentUser()
  isLoading.value = false
})
</script>

<template>
  <header class="border-app-border bg-app-surface sticky top-0 z-10 border-b">
    <div class="flex items-center justify-between px-8 py-4">
      <!-- Logo on the left -->
      <div class="cursor-pointer transition-opacity hover:opacity-80" @click="goToHome">
        <div class="gradient-heading text-3xl font-bold">logie</div>
      </div>

      <!-- Login/Signup buttons on the right (only if not logged in and loaded) -->
      <div v-if="!isLoading && !userStore.isLoggedIn" class="flex gap-x-4">
        <Button extra-classes="!text-sm !px-6 !py-2" @click="openLoginModal"> Login </Button>
        <Button extra-classes="!text-sm !px-6 !py-2" @click="openSignUpModal"> Sign Up </Button>
      </div>
    </div>
  </header>

  <!-- Modal for login/signup -->
  <FrontPageModal ref="modalRef" @authenticated="handleAuthenticated" />
</template>

<style scoped>
.gradient-heading {
  background: linear-gradient(
    270deg,
    var(--app-brand-start),
    var(--app-brand-mid),
    var(--app-brand-end)
  );
  color: transparent;
  background-clip: text;
}
</style>
