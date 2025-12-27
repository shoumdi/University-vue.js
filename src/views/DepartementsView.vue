<script setup lang="ts">
import { ref } from "vue";
import Button from "../components/Button.vue";
import IconButton from "../components/IconButton.vue";
import CourseItem from "../components/CourseItem.vue";

const departements = ref([
  {
    id: 0,
    title: "Programmation Orientée Objet",
    description: "Introduction aux concepts de la programmation orientée objet avec Java",
    departement: "📚 Informatique",
  },
  {
    id: 1,
    title: "Programmation Orientée Objet",
    description: "Introduction aux concepts de la programmation orientée objet avec Java",
    departement: "📚 Informatique",
  },
  {
    id: 2,
    title: "Programmation Orientée Objet",
    description: "Introduction aux concepts de la programmation orientée objet avec Java",
    departement: "📚 Informatique",
  },
  {
    id: 3,
    title: "Programmation Orientée Objet",
    description: "Introduction aux concepts de la programmation orientée objet avec Java",
    departement: "📚 Informatique",
  },
  {
    id: 4,
    title: "Programmation Orientée Objet",
    description: "Introduction aux concepts de la programmation orientée objet avec Java",
    departement: "📚 Informatique",
  },
]);

function deletItem(id: int) {
  const index = courses.value.findIndex((c) => c.id === id);
  courses.value.splice(index, 1);
}
</script>

<template>
  <div class="flex justify-between items-center">
    <p>Gestion des Départements</p>
    <Button icon='<i class="fa-solid fa-plus"></i>' label="Add Department" />
  </div>
  <ul class="flex flex-col gap-3 mt-4">
    <li v-for="course in departements" :key="course.id">
      <CourseItem
        :title="course.title"
        :description="course.description"
        :departement="course.departement"
      >
        <template #edit
          ><IconButton
            icon='<i class="fa-regular fa-pen-to-square"></i>'
            iconColor="text-yellow-500"
            bgHover="bg-orange-500"
        /></template>
        <template #delete
          ><IconButton
            @click="deletItem(course.id)"
            icon='<i class="fa-regular fa-trash-can"></i>'
            iconColor="text-red-500"
            bgHover="bg-red-50"
        /></template>
      </CourseItem>
    </li>
  </ul>
</template>
