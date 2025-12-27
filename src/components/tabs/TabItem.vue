<script setup lang="ts">
    import {defineProps,defineEmits} from 'vue'

    const props = defineProps<{
        label: string
        selected: boolean
    }>()
</script>

<template>
    <div class="px-1 py-2 text-neutral-600 cursor-pointer
 hover:text-neutral-900 aria-checked:text-indigo-600 aria-checked:border-b-2 aria-checked:border-b-indigo-600" 
        :aria-checked = selected>
    {{label}}
    </div>
</template>