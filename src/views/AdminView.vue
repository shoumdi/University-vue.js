<script setup lang="ts">
import Header from "../components/Header.vue";
import Button from "../components/Button.vue";
import CourseItem from "../components/CourseItem.vue";
import CardItem from "../components/CardItem.vue";
import TabItem from "../components/tabs/TabItem.vue";
import CoursesView from "./CoursesView.vue";
import DepartementsView from "./DepartementsView.vue";
import UsersView from "./UsersView.vue";
import "swiper/css";

import { ref } from "vue";
import { Swiper, SwiperSlide } from "swiper/vue";

const swiperView = ref(null);
const selectedTab = ref(0);

const courses = [
  {
    title: "Programmation Orientée Objet",
    description: "Introduction aux concepts de la programmation orientée objet avec Java",
    departement: "📚 Informatique",
  },
  {
    title: "Programmation Orientée Objet",
    description: "Introduction aux concepts de la programmation orientée objet avec Java",
    departement: "📚 Informatique",
  },
  {
    title: "Programmation Orientée Objet",
    description: "Introduction aux concepts de la programmation orientée objet avec Java",
    departement: "📚 Informatique",
  },
  {
    title: "Programmation Orientée Objet",
    description: "Introduction aux concepts de la programmation orientée objet avec Java",
    departement: "📚 Informatique",
  },
  {
    title: "Programmation Orientée Objet",
    description: "Introduction aux concepts de la programmation orientée objet avec Java",
    departement: "📚 Informatique",
  },
];
const items = [
  { title: "Departements", count: 2 },
  { title: "Courses", count: 5 },
  { title: "Utilisateurs", count: 12 },
];

const tabs = [
  { id: 0, label: "Departements" },
  { id: 1, label: "Couses" },
  { id: 2, label: "Users" },
];

/// methodes
function onSwipe(swiper) {
  swiperView.value = swiper;
}

function onTabSelected(index: int) {
  console.log(index);
  selectedTab.value = index;
  swiperView.value?.slideTo(index);
}
</script>

<template>
  <Header pageName="Student" userName="xFawzer" />
  <main class="pt-24 px-4 h-screen bg-neutral-100">
    <section>
      <ul class="grid grid-cols-4 gap-3">
        <li v-for="item in items">
          <CardItem :title="item.title" :count="item.count" />
        </li>
      </ul>
    </section>
    <section class="p-3 mt-4 bg-neutral-50 rounded-md border-1 border-neutral-200">
      <ul class="flex">
        <li v-for="tab in tabs">
          <TabItem
            :label="tab.label"
            :selected="tab.id === selectedTab"
            @click="onTabSelected(tab.id)"
          />
        </li>
      </ul>
      <swiper @swiper="onSwipe" :slides-per-view="1" :space-between="50">
        <swiper-slide><DepartementsView /></swiper-slide>
        <swiper-slide><CoursesView /></swiper-slide>
        <swiper-slide><UsersView /></swiper-slide>
      </swiper>
    </section>
  </main>
</template>
