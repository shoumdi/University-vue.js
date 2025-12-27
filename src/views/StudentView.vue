<script setup lang="ts">
    import Header from '../components/Header.vue'
    import CourseItem from '../components/CourseItem.vue'
    const courses = [{title:"Programmation Orientée Objet",description:"Introduction aux concepts de la programmation orientée objet avec Java",departement:"📚 Informatique"},
        {title:"Programmation Orientée Objet",description:"Introduction aux concepts de la programmation orientée objet avec Java",departement:"📚 Informatique"},
        {title:"Programmation Orientée Objet",description:"Introduction aux concepts de la programmation orientée objet avec Java",departement:"📚 Informatique"},
        {title:"Programmation Orientée Objet",description:"Introduction aux concepts de la programmation orientée objet avec Java",departement:"📚 Informatique"},
        {title:"Programmation Orientée Objet",description:"Introduction aux concepts de la programmation orientée objet avec Java",departement:"📚 Informatique"}]
</script>

<template>
    <Header 
        pageName="Student"
        userName="xFawzer"
     />
    <main class="pt-24 px-4 h-screen bg-neutral-100">
        <section class ="p-3 bg-neutral-50 rounded-md border-1 border-neutral-200">
            <h2 class="font-bold">My Courses</h2>
            <ul class="flex flex-col gap-3 mt-4">
                <li v-for="course in courses" :key="course.id">
                    <CourseItem 
                        :title=course.title
                        :description=course.description
                        :departement=course.departement
                    />
                </li>
            </ul>
        </section>
    </main>
</template>