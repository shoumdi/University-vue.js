<script setup lang="ts">
    import {defineProps} from 'vue'
    import TextButton from '../components/TextButton.vue'

    const props = defineProps<{
        pageName : string
        userName : string
    }>();


</script>

<template>
    <header class="p-3 flex w-full justify-between absolute bg-neutral-50 border-b-1 border-b-neutral-200">
        <div>
            <h1 
                class="font-bold text-md"
            >Tableau de bord - {{pageName}}</h1>
            <p  
                class="text-neutral-600"
                >Bienvenue, {{userName}}</p>
        </div>

        <TextButton
            label =  "Logout"
         />
    </header>
</template>