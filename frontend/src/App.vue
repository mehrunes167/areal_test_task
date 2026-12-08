<script setup>
import { ref } from 'vue'
const count = ref(0)
</script>

<template>
  <v-layout>
    <v-app-bar color="teal-darken-4">
      <v-btn to="/">Статьи</v-btn>
      <v-btn to="/article/create/">Создать статью</v-btn>
      <v-btn to="/analytic">Поиск комментариев</v-btn>
    </v-app-bar>
    <v-main>
      <v-container fluid>
        <router-view />
      </v-container>
    </v-main>
  </v-layout>
</template>

<style scoped>
button {
  font-weight: bold;
}
</style>
