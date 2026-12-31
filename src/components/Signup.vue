<script setup lang="ts">
import { Ref, ref } from 'vue'
import { CreateLockerResponse, saveLocker } from '@/api/user'
import { isPasswordValid } from '@/logic/pwd'

import { Ellipsis } from 'lucide-vue-next'

import Button from './Button.vue'
import Input from './Input.vue'
import Password from './Password.vue'
import SectionHeading from './SectionHeading.vue'

const emit = defineEmits(['authenticated'])

const lname: Ref<string> = ref('')
const password: Ref<string> = ref('')
const cnfrm_password: Ref<string> = ref('')
const email: Ref<string> = ref('')
const errorMessage: Ref<string> = ref('')
const loading: Ref<boolean> = ref(false)

const validatePassword = (
  password: string,
  confirmPassword: string
): { valid: boolean; message: string } => {
  if (password !== confirmPassword) {
    return {
      valid: false,
      message: 'Passwords do not match.',
    }
  }

  const isValid = isPasswordValid(password)

  if (!isValid) {
    return {
      valid: false,
      message:
        'Password does not meet strength requirements (8+ chars, uppercase, lowercase, number and symbol).',
    }
  }

  return {
    valid: true,
    message: '',
  }
}

const createLocker = async () => {
  loading.value = true
  errorMessage.value = '' // Clear previous error message

  try {
    if (!lname.value || !password.value || !cnfrm_password.value) {
      errorMessage.value = 'Please fill in all required fields.'
      return
    }

    const passwordValidation = validatePassword(password.value, cnfrm_password.value)
    if (!passwordValidation.valid) {
      errorMessage.value = passwordValidation.message
      return
    }

    let response: CreateLockerResponse = await saveLocker(
      lname.value,
      password.value,
      cnfrm_password.value,
      email.value
    )

    if (response.success) {
      emit('authenticated')
    } else {
      errorMessage.value = response.message || 'Signup failed. Try again after sometime.'
      console.error('Signup failed:', response.message)
    }
  } catch (error: any) {
    console.error('Error creating locker:', error)
    // Handle network or other unexpected errors
    if (error.data?.detail) {
      errorMessage.value = error.data.detail
    } else if (error.data?.message) {
      errorMessage.value = error.data.message
    } else {
      errorMessage.value = 'An unexpected error occurred. Please try again.'
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <form class="flex flex-col gap-y-4" @submit.prevent>
    <SectionHeading>Create locker</SectionHeading>

    <Input
      id="username"
      v-model="lname"
      :required="true"
      type="text"
      name="username"
      placeholder="Locker name"
    />

    <Password
      id="password"
      v-model="password"
      :required="true"
      name="password"
      placeholder="Password"
    />

    <Password
      id="cnfrm-password"
      v-model="cnfrm_password"
      :required="true"
      name="cnfrm-password"
      placeholder="Confirm password"
    />

    <!-- <Input type="text" id="email" v-model="email" name="email"
        placeholder="Email (optional)" /> -->

    <div v-if="errorMessage" class="text-app-danger-text text-base/5">{{ errorMessage }}</div>

    <Button
      :disabled="loading"
      extra-classes="!flex !items-center !justify-center"
      @click="createLocker"
    >
      <span v-if="loading" class="flex items-end gap-x-2">
        Creating locker <Ellipsis color="var(--app-text-inverse)" />
      </span>
      <span v-else>Create locker</span>
    </Button>
  </form>
</template>

<style scoped></style>
