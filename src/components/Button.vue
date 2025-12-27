<script setup lang="ts">
import { defineProps, defineEmits } from "vue";

defineProps<{
  label?: string;
  icon?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}>();

const emit = defineEmits<{
  click: [];
}>();
</script>

<template>
  <button
    class="px-6 py-2 rounded-md bg-indigo-700 text-white hover:bg-indigo-900 disabled:bg-neutral-300"
    :type="type ?? 'button'"
    :disabled="disabled ?? false"
    @click="emit('click')"
  >
    <span v-if="icon" v-html="icon" class="me-3"></span>
    <span v-if="label">{{ label }}</span>
  </button>
</template>
