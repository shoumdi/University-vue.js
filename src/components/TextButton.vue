<script setup lang="ts">
 import { defineProps, defineEmits } from 'vue'

defineProps<{
  label: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}>()

const emit = defineEmits<{
  click: []}
  >()

</script>

<template>
   <button
    class="px-6 rounded-md text-neutral-900 hover:bg-neutral-300 disabled:bg-neutral-300"
    :type="type ?? 'button'"
    :disabled="disabled ?? false"
    @click="emit('click')"
    ><i class="fa-solid fa-arrow-right-from-bracket me-4"></i>{{ label }}</button>
</template>