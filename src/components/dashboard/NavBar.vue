<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Search } from 'lucide-vue-next'
import { useUserStore } from '../../stores/user'
import Input from '../Input.vue'
import Button from '../Button.vue'
import UserOptions from './UserOptions.vue'

const userStore = useUserStore()
const router = useRouter()
const searchQuery = ref('')

const submitSearch = () => {
  const query = searchQuery.value.trim()
  if (!query) {
    return
  }
  router.push({ name: 'search', query: { name: query } })
}
</script>

<template>
  <div class="bg-app-surface-muted flex h-fit w-full flex-wrap items-center gap-x-14 gap-y-3">
    <div class="order-1 content-center p-3 pl-6">
      <h1 class="text-xl font-bold">
        {{ userStore.currentUser?.locker_name }}
      </h1>
    </div>
    <div class="order-3 -mt-6 w-full p-3 md:order-2 md:mt-0 md:w-1/3 md:content-center">
      <Input
        v-model:model-value="searchQuery"
        extra-div-classes="rounded-full! focus-within:ring-app-accent-subtle! border-app-border-strong! border!"
        extra-input-classes="pl-5"
        placeholder="Search other locker..."
        @keydown.enter="submitSearch"
      >
        <Button
          extra-classes="!border-none !text-app-text-primary !bg-app-surface-control hover:!bg-app-surface-hover !rounded-full !bg-none"
          @click="submitSearch"
        >
          <Search class="h-5 w-5" />
        </Button>
      </Input>
    </div>
    <div class="order-2 mr-3 ml-auto p-3 md:order-3">
      <UserOptions @logout="$emit('logout')" />
    </div>
  </div>
</template>

<style scoped></style>
