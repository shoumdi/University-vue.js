<script setup lang="ts">
    import TextField from '../components/TextField.vue'
    import Button from '../components/Button.vue'
    import {ref,computed} from 'vue'

    const email = ref<string>('sss')
    const password = ref<string>('sss')
    const disabled = computed(() => {
        console.log("ssssssssss")
        return email.value === '' || password.value === ''})
</script>

<template>
    <main class = "flex h-screen">
        <div class="h-full basis-1 grow-1">
            <img 
            src="https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            class="w-full h-full object-cover"
            alt="school image">
        </div>
        
        <section class="h-fit self-center basis-1 grow-1">
            <h1 class="w-2/3 mx-auto font-bold">Welcome back!</h1>
            <form 
                method="post"
                class="flex flex-col w-2/3 mx-auto gap-4"
                >
                <TextField 
                    label="Email adresse" 
                    :value = 'email'
                    type = "email"
                    @value-change = "v=> email=v"
                    placeHolder="Enter your Email" />

                <TextField 
                    label="Password" 
                    :value = 'password'
                    type = "password"
                    @value-change = "v=> password = v"
                    placeHolder="*******" />

                <Button 
                    label="Login" 
                    type="submit"
                    :disabled = 'disabled'
                    @onClick = "console.log('vhjjhgfd')"/>
            </form>
        </section>
    </main>
</template>