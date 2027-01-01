<script setup lang="ts">
interface Props {
  btnClass?: string
  extraClasses?: string
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}

const props = withDefaults(defineProps<Props>(), {
  btnClass:
    'text-app-button-label py-2 px-3 rounded-xl \
        cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
  disabled: false,
  type: 'submit',
})

const emit = defineEmits(['click'])
</script>

<template>
  <button
    :type="type"
    :class="`${btnClass} btnStyle ${extraClasses || ''}`"
    :disabled="disabled"
    @click="emit('click')"
  >
    <slot></slot>
  </button>
</template>

<style scoped>
.btnStyle {
  background: linear-gradient(
    90deg,
    var(--app-button-start) 0%,
    var(--app-button-mid) 50%,
    var(--app-button-end) 100%
  );
  background-size: 300% 100%;
  background-position: 100% 50%;
  transition:
    background-position 1100ms cubic-bezier(0.22, 0.9, 0.28, 1),
    filter 60ms linear,
    transform 80ms ease;
  will-change: background-position, transform, filter;
}

.btnStyle:hover {
  /* slide the gradient right-to-left and slightly darken */
  background-position: 0% 50%;
  filter: brightness(0.96);
}
</style>
