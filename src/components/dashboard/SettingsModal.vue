<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ArrowLeft, ChevronRight, KeyRound, Moon, Palette, ShieldAlert, Sun } from 'lucide-vue-next'
import Modal from '@/components/Modal.vue'
import Label from '@/components/Label.vue'
import Password from '@/components/Password.vue'
import Button from '@/components/Button.vue'
import { isPasswordValid } from '@/logic/pwd'
import { clearFolderPath, clearParentId } from '@/logic/fpath'
import { useThemeStore } from '@/stores/theme'

import { changePassword, deleteLocker } from '@/api/user'

const emit = defineEmits(['close'])

const errorMessage = ref('')
const deleteErrorMessage = ref('')
const themeStore = useThemeStore()

// Tab Management
const currentTab = ref<'password' | 'delete' | 'theme'>('password')
const mobileView = ref<'menu' | 'form'>('menu')

function openMobileTab(tab: 'password' | 'delete' | 'theme') {
  currentTab.value = tab
  mobileView.value = 'form'
}

function returnToMobileMenu() {
  mobileView.value = 'menu'
}

// Form States
const passwordForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: '',
})

const deleteForm = reactive({
  confirmPassword: '',
})

// Submit Handlers
async function handleChangePassword() {
  if (passwordForm.newPassword !== passwordForm.confirmPassword) {
    errorMessage.value = 'New passwords do not match!'
    return
  }

  if (!isPasswordValid(passwordForm.newPassword)) {
    errorMessage.value =
      'New password does not meet strength requirements (8+ chars, uppercase, lowercase, number and symbol).'
    return
  }

  if (passwordForm.oldPassword === passwordForm.newPassword) {
    errorMessage.value = 'New password cannot be the same as the old password.'
    return
  }

  try {
    const response = await changePassword(passwordForm.oldPassword, passwordForm.newPassword)
    if (response.success == false) {
      errorMessage.value =
        response.message ||
        'Failed to change password. Please check your old password and try again.'
      return
    }

    errorMessage.value = ''
    alert('Password changed successfully!')
    emit('close')
  } catch (err) {
    errorMessage.value = 'Failed to change password. Please check your old password and try again.'
  }
}

async function handleDeleteLocker() {
  if (!deleteForm.confirmPassword) {
    deleteErrorMessage.value = 'Please enter your password to confirm deletion.'
    return
  }

  const doubleCheck = confirm('Are you absolutely sure? This cannot be undone.')
  if (!doubleCheck) {
    return
  }

  try {
    const response = await deleteLocker(deleteForm.confirmPassword)
    if (response.success == false) {
      deleteErrorMessage.value =
        response.message || 'Failed to delete locker. Please check your password and try again.'
      return
    }

    deleteErrorMessage.value = ''
    // Clear the local storage which holds pid.
    clearFolderPath() // Clear folder path on locker deletion
    clearParentId() // Clear parent ID on locker deletion

    alert('Locker deleted successfully!')
    // Refresh the page as the session is cleared
    window.location.reload()
  } catch (err) {
    deleteErrorMessage.value = 'Failed to delete locker. Please check your password and try again.'
  }
}
</script>

<template>
  <Teleport to="body">
    <Modal modal-title="Settings" @close="$emit('close')">
      <div
        class="settings-stage relative mx-0 my-0 flex min-h-95 w-[calc(100vw-3rem)] max-w-lg overflow-hidden lg:-mx-6 lg:-my-4 lg:min-h-95 lg:w-200 lg:max-w-none lg:overflow-visible"
      >
        <section
          class="mobile-settings-menu p-4 lg:hidden"
          :class="{ 'mobile-menu-away': mobileView === 'form' }"
          aria-label="Settings menu"
        >
          <p class="text-app-text-muted text-xs font-semibold tracking-[0.16em] uppercase">
            Account
          </p>
          <h2 class="text-app-text-primary mt-1 text-xl font-bold">Settings</h2>
          <p class="text-app-text-muted mt-1 text-sm">
            Manage your password, locker, and appearance.
          </p>

          <div class="mt-5 flex flex-col gap-3">
            <button
              type="button"
              class="mobile-setting-option group border-app-border bg-app-surface/80 hover:border-app-accent-subtle hover:bg-app-accent-soft/70 focus-visible:outline-app-accent flex w-full items-center gap-3 rounded-xl border p-4 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2"
              @click="openMobileTab('theme')"
            >
              <span
                class="bg-app-accent-subtle text-app-accent-strong flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
              >
                <Palette class="h-5 w-5" />
              </span>
              <span class="min-w-0 flex-1">
                <span class="text-app-text-primary block text-sm font-semibold">Theme</span>
                <span class="text-app-text-muted mt-0.5 block text-xs"
                  >Choose light or dark appearance</span
                >
              </span>
              <ChevronRight
                class="text-app-text-subtle h-5 w-5 transition-transform group-hover:translate-x-0.5"
              />
            </button>

            <button
              type="button"
              class="mobile-setting-option group border-app-border bg-app-surface/80 hover:border-app-accent-subtle hover:bg-app-accent-soft/70 focus-visible:outline-app-accent flex w-full items-center gap-3 rounded-xl border p-4 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2"
              @click="openMobileTab('password')"
            >
              <span
                class="bg-app-accent-subtle text-app-accent-strong flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
              >
                <KeyRound class="h-5 w-5" />
              </span>
              <span class="min-w-0 flex-1">
                <span class="text-app-text-primary block text-sm font-semibold"
                  >Change Password</span
                >
                <span class="text-app-text-muted mt-0.5 block text-xs"
                  >Update your account password</span
                >
              </span>
              <ChevronRight
                class="text-app-text-subtle h-5 w-5 transition-transform group-hover:translate-x-0.5"
              />
            </button>

            <button
              type="button"
              class="mobile-setting-option group border-app-danger-border bg-app-surface/80 hover:border-app-danger hover:bg-app-danger-soft/70 focus-visible:outline-app-danger flex w-full items-center gap-3 rounded-xl border p-4 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2"
              @click="openMobileTab('delete')"
            >
              <span
                class="bg-app-danger-soft text-app-danger-text flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
              >
                <ShieldAlert class="h-5 w-5" />
              </span>
              <span class="min-w-0 flex-1">
                <span class="text-app-text-primary block text-sm font-semibold">Delete Locker</span>
                <span class="text-app-text-muted mt-0.5 block text-xs"
                  >Permanently remove your locker</span
                >
              </span>
              <ChevronRight
                class="text-app-danger h-5 w-5 transition-transform group-hover:translate-x-0.5"
              />
            </button>
          </div>
        </section>

        <aside
          class="border-app-border bg-app-surface-subtle/50 hidden flex-col border-r py-4 lg:flex lg:w-1/3 lg:shrink-0 lg:basis-1/3"
        >
          <button
            :class="[
              'w-full cursor-pointer border-l-4 py-3.5 pr-3 pl-4 text-left text-sm font-semibold transition-all focus:outline-none',
              currentTab === 'theme'
                ? 'border-app-accent-hover bg-app-accent-subtle/80 text-app-accent-strong'
                : 'text-app-text-muted hover:text-app-text-primary hover:bg-app-surface-muted border-transparent',
            ]"
            @click="currentTab = 'theme'"
          >
            Theme
          </button>

          <button
            :class="[
              'w-full cursor-pointer border-l-4 py-3.5 pr-3 pl-4 text-left text-sm font-semibold transition-all focus:outline-none',
              currentTab === 'password'
                ? 'border-app-accent-hover bg-app-accent-subtle/80 text-app-accent-strong'
                : 'text-app-text-muted hover:text-app-text-primary hover:bg-app-surface-muted border-transparent',
            ]"
            @click="currentTab = 'password'"
          >
            Change Password
          </button>

          <button
            :class="[
              'w-full cursor-pointer border-l-4 py-3.5 pr-3 pl-4 text-left text-sm font-semibold transition-all focus:outline-none',
              currentTab === 'delete'
                ? 'border-app-danger-strong bg-app-danger-border text-app-danger-text'
                : 'text-app-text-muted hover:text-app-text-primary hover:bg-app-surface-muted border-transparent',
            ]"
            @click="currentTab = 'delete'"
          >
            Delete Locker
          </button>
        </aside>

        <main
          class="mobile-settings-form flex w-full flex-col justify-between p-4 lg:w-2/3 lg:min-w-0 lg:flex-1 lg:p-6"
          :class="{
            'mobile-form-visible': mobileView === 'form',
            'mobile-theme-view': currentTab === 'theme',
          }"
        >
          <button
            type="button"
            class="text-app-text-secondary hover:bg-app-surface-muted hover:text-app-text-primary focus-visible:outline-app-accent mb-4 inline-flex w-fit items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden"
            @click="returnToMobileMenu"
          >
            <ArrowLeft class="h-4 w-4" />
            Settings
          </button>
          <section v-if="currentTab === 'theme'" class="space-y-4">
            <div>
              <h2 class="text-app-text-primary text-xl font-bold">Theme</h2>
              <p class="text-app-text-muted mt-1 text-sm">Choose how Logie looks on this device.</p>
            </div>

            <div
              class="border-app-border bg-app-surface flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p class="text-app-text-primary text-sm font-semibold">Appearance</p>
                <p class="text-app-text-muted mt-1 text-xs">Your choice is saved on this device.</p>
              </div>
              <div
                class="border-app-border bg-app-surface-muted inline-flex self-start rounded-lg border p-1"
                role="group"
                aria-label="Theme preference"
              >
                <button
                  type="button"
                  class="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors"
                  :class="
                    themeStore.mode === 'light'
                      ? 'bg-app-surface text-app-text-primary'
                      : 'text-app-text-muted hover:text-app-text-primary'
                  "
                  :aria-pressed="themeStore.mode === 'light'"
                  @click="themeStore.setTheme('light')"
                >
                  <Sun class="h-4 w-4" />
                  Light
                </button>
                <button
                  type="button"
                  class="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors"
                  :class="
                    themeStore.mode === 'dark'
                      ? 'bg-app-surface text-app-text-primary'
                      : 'text-app-text-muted hover:text-app-text-primary'
                  "
                  :aria-pressed="themeStore.mode === 'dark'"
                  @click="themeStore.setTheme('dark')"
                >
                  <Moon class="h-4 w-4" />
                  Dark
                </button>
              </div>
            </div>
          </section>

          <form
            v-if="currentTab === 'password'"
            class="flex h-full flex-col justify-between gap-5"
            @submit.prevent="handleChangePassword"
          >
            <div class="flex flex-col gap-5">
              <div class="flex flex-col gap-1.5">
                <Label for="old-password">Old Password</Label>
                <Password
                  id="old-password"
                  v-model="passwordForm.oldPassword"
                  placeholder="Enter your current password"
                  required
                />
              </div>

              <div class="flex flex-col gap-1.5">
                <Label for="new-password">New Password</Label>
                <Password
                  id="new-password"
                  v-model="passwordForm.newPassword"
                  placeholder="Enter your new password"
                  required
                />
              </div>

              <div class="flex flex-col gap-1.5">
                <Label for="confirm-password">Confirm New Password</Label>
                <Password
                  id="confirm-password"
                  v-model="passwordForm.confirmPassword"
                  placeholder="Confirm your new password"
                  required
                />
              </div>
              <p v-if="errorMessage" class="text-app-danger-text text-base/5">{{ errorMessage }}</p>
            </div>

            <Button
              type="submit"
              class="bg-app-accent-hover hover:bg-app-accent-strong text-app-button-label mt-4 self-end"
            >
              Update Password
            </Button>
          </form>

          <form
            v-else-if="currentTab === 'delete'"
            class="flex h-full flex-col justify-between gap-5"
            @submit.prevent="handleDeleteLocker"
          >
            <div class="flex flex-col gap-5">
              <div class="bg-app-danger-soft border-app-danger-border rounded-md border p-4">
                <div class="flex flex-col gap-1">
                  <span class="text-app-danger-text text-sm font-bold"
                    >Warning: Permanent Action</span
                  >
                  <p class="text-app-danger-strong text-xs leading-relaxed">
                    Deleting this locker is a one-time action. All stored files, passwords, and data
                    will be permanently wiped out. This action cannot be reversed.
                  </p>
                </div>
              </div>

              <div class="flex flex-col gap-1.5">
                <Label for="delete-confirm-password" class="text-app-danger-text"
                  >Enter Password to Confirm</Label
                >
                <Password
                  id="delete-confirm-password"
                  v-model="deleteForm.confirmPassword"
                  placeholder="Enter your current password"
                  required
                />
              </div>

              <p v-if="deleteErrorMessage" class="text-app-danger-text text-base/5">
                {{ deleteErrorMessage }}
              </p>
            </div>

            <Button
              type="submit"
              class="bg-app-danger-action! hover:bg-app-danger-action-hover! text-app-button-label! self-end bg-none!"
            >
              Permanently Delete Locker
            </Button>
          </form>
        </main>
      </div>
    </Modal>
  </Teleport>
</template>

<style scoped>
.settings-stage {
  height: min(23.75rem, calc(100dvh - 8rem));
  min-height: 0;
}

.mobile-settings-menu,
.mobile-settings-form {
  transition:
    transform 280ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 220ms ease;
}

.mobile-settings-menu {
  position: absolute;
  inset: 0;
  width: 100%;
  max-height: 100%;
  overflow-y: auto;
  overscroll-behavior-y: contain;
  -webkit-overflow-scrolling: touch;
  opacity: 1;
  transform: translateX(0);
}

.mobile-settings-menu.mobile-menu-away {
  opacity: 0;
  transform: translateX(-100%);
  pointer-events: none;
}

.mobile-settings-form {
  position: absolute;
  inset: 0;
  width: 100%;
  overflow-y: auto;
  overscroll-behavior-y: contain;
  opacity: 0;
  transform: translateX(100%);
  pointer-events: none;
}

.mobile-settings-form.mobile-form-visible {
  opacity: 1;
  transform: translateX(0);
  pointer-events: auto;
}

.mobile-settings-form.mobile-theme-view {
  justify-content: flex-start;
  gap: 1rem;
}

@media (min-width: 64rem) {
  .settings-stage {
    height: auto;
    min-height: 23.75rem;
  }

  .mobile-settings-menu,
  .mobile-settings-form {
    position: static;
    overflow: visible;
    opacity: 1;
    transform: none;
    pointer-events: auto;
  }

  .mobile-settings-menu {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .mobile-settings-menu,
  .mobile-settings-form {
    transition-duration: 1ms;
  }
}
</style>
