<script setup lang="ts">
import { defineProps } from "vue";

const props = defineProps<{
  title: string;
  description: string;
  departement: string;
}>();
</script>

<template>
  <div
    class="flex justify-between gap-2 p-3 border-1 border-neutral-200 rounded-md hover:bg-indigo-50/30"
  >
    <div>
      <h4>{{ title }}</h4>
      <p>{{ description }}</p>
      <span>{{ departement }}</span>
    </div>

    <div class="flex">
      <div v-if="$slots.edit"><slot name="edit" /></div>
      <div v-if="$slots.delete"><slot name="delete" /></div>
    </div>
  </div>
</template>
