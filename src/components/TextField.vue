<script setup lang="ts">
    import {defineProps,defineEmits} from 'vue'

    const props = defineProps<{
        type : String,
        value : String 
        label : String
        placeHolder : String
    }>()
    const emit = defineEmits<{'value-change': [value: String]}>()

    function handleInput(event: Event) {
        const target = event.target as HTMLInputElement
        emit('value-change',target.value)
        const v = target.value
    }
</script>


<template>
    <div class="flex flex-col gap-1">
        <label class="">{{props.label}}</label>
        <input 
            class="p-2 rounded-md bg-neutral-100 focus:outline-indigo-800"
            :type= "type"
            :placeHolder = 'placeHolder'   
            :value = "value"
            @input = "handleInput"
            required
        />
    </div>
</template>