<script setup>
import { ref } from 'vue'
import { useStore } from 'vuex'
import { useRoute } from 'vue-router'
const route = useRoute()
const store = useStore()
const text = ref('')
const createComment = async () => {
  await store.dispatch('createComment', {
    id: route.params.id,
    text: text.value,
  })
}
</script>

<template>
  <v-text-field v-model="text" />
  <v-btn @click="createComment" color="primary">Написать коммент</v-btn>
</template>

<style scoped>
button {
  font-weight: bold;
}
</style>
