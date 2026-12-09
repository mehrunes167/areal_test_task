<script setup>
import { ref } from 'vue'
import { useStore } from 'vuex'
import { useRoute } from 'vue-router'
const props = defineProps(['comment'])
const isEdit = ref(false)
const text = ref(props.comment ? props.comment.text : '')
const store = useStore()
const route = useRoute()
const saveComment = async () => {
  await store.dispatch('updateComment', {
    id: route.params.id,
    commentId: props.comment.id,
    text: text.value,
  })
  isEdit.value = false
}
const deleteComment = async () => {
  await store.dispatch('deleteComment', {
    id: route.params.id,
    commentId: props.comment.id,
  })
}
</script>

<template>
  <v-container v-if="!isEdit">
    <v-responsive class="border pa-4">{{ comment.text }}</v-responsive>
    <v-btn @click="isEdit = true" color="primary">Редактировать</v-btn>
    <v-btn @click="deleteComment()" color="primary">Удалить</v-btn>
  </v-container>
  <v-container v-else>
    <v-text-field v-model="text" />
    <v-btn @click="saveComment" color="primary">Сохранить</v-btn>
  </v-container>
</template>

<style scoped>
button {
  font-weight: bold;
}
</style>
