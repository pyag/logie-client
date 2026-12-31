<script setup lang="ts">
import { ref } from 'vue'
import { Eye } from 'lucide-vue-next'
import { EyeClosed } from 'lucide-vue-next'

import Button from './Button.vue'
import Input from './Input.vue'

interface Props {
  disabled?: boolean
  placeholder?: string
  id?: string
  name?: string
  required?: boolean
  modelValue?: string
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  id: '',
  name: '',
  required: false,
  placeholder: '',
  modelValue: '',
})

const emit = defineEmits(['update:modelValue'])

const visible = ref(false)
const type = ref('password')

function toggleVisibility() {
  visible.value = !visible.value
  type.value = visible.value ? 'text' : 'password'
}
</script>

<template>
  <Input
    :id="id"
    :type="type"
    :name="name"
    :placeholder="placeholder"
    :disabled="disabled"
    :required="required"
    :model-value="modelValue"
    @update:model-value="(value) => emit('update:modelValue', value)"
  >
    <Button
      type="button"
      extra-classes="!border-none !text-app-text-subtle hover:!bg-app-surface-hover !rounded-lg !bg-none !py-0"
      @click="toggleVisibility"
    >
      <template v-if="visible">
        <EyeClosed class="text-app-text-muted h-5.5 w-5" stroke-width="1.3" />
      </template>
      <template v-else>
        <Eye class="text-app-text-muted h-5.5 w-5" stroke-width="1.3" />
      </template>
    </Button>
  </Input>
</template>

<style scoped></style>
