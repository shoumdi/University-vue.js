<script setup lang="ts">
interface CardProps {
  title: string
  count: number
  icon: string
}

const { title, count, icon }  = defineProps<CardProps>()
</script>

<template>
    <div class="p-5 flex justify-content-between align-items-center gap-2 bg-neutral-50 border-1 border-neutral-200 rounded-md">
        <div class="flex flex-col">
            <p class="text-neutral-600">{{title}}</p>
            <p>{{count}}</p>
        </div>
        <span class="size-8 grid justify-content-center align-items-center">{{icon}}</span>
    </div>
</template>