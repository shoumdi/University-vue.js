<script setup lang="ts">
    import Header from '../components/Header.vue'
    import CourseItem from '../components/CourseItem.vue'
    import CardItem from '../components/CardItem.vue'
    const courses = [{title:"Programmation Orientée Objet",description:"Introduction aux concepts de la programmation orientée objet avec Java",departement:"📚 Informatique"},
        {title:"Programmation Orientée Objet",description:"Introduction aux concepts de la programmation orientée objet avec Java",departement:"📚 Informatique"},
        {title:"Programmation Orientée Objet",description:"Introduction aux concepts de la programmation orientée objet avec Java",departement:"📚 Informatique"},
        {title:"Programmation Orientée Objet",description:"Introduction aux concepts de la programmation orientée objet avec Java",departement:"📚 Informatique"},
        {title:"Programmation Orientée Objet",description:"Introduction aux concepts de la programmation orientée objet avec Java",departement:"📚 Informatique"}]
    const items = [
        {title:"Courses",count:2},
        {title:"Students",count:5}]
</script>

<template>
    <Header 
        pageName="Student"
        userName="xFawzer"
     />
    <main class="pt-24 px-4 h-screen bg-neutral-100">
        <section>
            <ul class="grid grid-cols-4 gap-3">
                <li v-for="item in items">
                    <CardItem
                        :title=item.title
                        :count=item.count
                     />
                </li>
            </ul>
        </section>
        <section class ="p-3 mt-4 bg-neutral-50 rounded-md border-1 border-neutral-200">
            <h2 class="font-bold">My Courses</h2>
            <ul class="grid grid-cols-2 gap-2 mt-4">
                <li v-for="course in courses":key="course.id">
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