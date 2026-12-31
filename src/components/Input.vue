<script setup lang="ts">
import { useAttrs } from 'vue';

interface Props {
    inputClazz?: string;
    divClazz?: string;
    extraInputClasses?: string;
    extraDivClasses?: string;
    disabled?: boolean;
    placeholder?: string;
    type?: string;
    id?: string;
    name?: string;
    required?: boolean;
    modelValue?: string;
}

const props = withDefaults(defineProps<Props>(), {
    inputClazz: `flex-1 border-none outline-none bg-transparent rounded-none focus:outline-none focus:ring-0 py-1 px-2`,
    divClazz: `flex p-1 border-none border-app-border-strong rounded-lg
    bg-app-surface-control focus-within:ring-1 focus-within:ring-app-border-strong`,

    disabled: false,
    type: "",
    id: "",
    name: "",
    required: false,
    placeholder: "",
    modelValue: "",
    extraDivClasses: "",
    extraInputClasses: "",
});

const emit = defineEmits(['update:modelValue']);
const attrs = useAttrs();
</script>

<template>
<div :class="`${divClazz} ${extraDivClasses || ''}`">
    <input
        v-bind="attrs"
        :class="`${inputClazz} ${extraInputClasses || ''}`"
        :disabled="disabled"
        :placeholder="placeholder"
        :type="type"
        :id="id"
        :name="name"
        :value="modelValue"
        :required="required"
        @input="emit('update:modelValue', $event.target.value)"/>
    <slot></slot>
</div>
</template>

<style scoped>

</style>
