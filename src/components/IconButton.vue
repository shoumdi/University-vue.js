<script setup lang="ts">
import { defineProps, defineEmits } from "vue";

const props = defineProps<{
  icon?: string;
  bgHover?: string;
  iconColor?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}>();

const emit = defineEmits<{
  click: [];
}>();
</script>

<template>
  <button
    :class="[
      'size-8 rounded-md disabled:bg-neutral-300',
      iconColor ?? 'text-indigo-700',
      `hover:${bgHover ?? 'bg-indigo-100'}`,
    ]"
    :type="type ?? 'button'"
    :disabled="disabled ?? false"
    @click="emit('click')"
  >
    <span v-if="icon" v-html="icon"></span>
  </button>
</template>
