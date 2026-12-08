<script setup>
import { ref } from 'vue'
import { useStore } from 'vuex'
const props = defineProps(['comment'])
const emit = defineEmits(['save'])
const isEdit = ref(false)
const text = ref(props.comment ? props.comment.text : '')
const store = useStore()
const saveComment = async () => {
  if (props.comment) {
    // для создания или обновления статьи
    await store.dispatch('updateComment', {
      id: props.comment.id,
      articleId: props.comment.articleId,
      text: text.value,
    })
    isEdit.value = false
    emit('save')
  }
}
const deleteComment = async (comment) => {
  await store.dispatch('deleteComment', {
    id: comment.id,
    articleId: comment.articleId,
  })
}
</script>

<template>
  <v-container v-if="!isEdit">
    <v-responsive class="border pa-4">{{ comment.text }}</v-responsive>
    <v-btn @click="isEdit = true" color="primary">Редактировать</v-btn>
    <v-btn @click="deleteComment(comment)" color="primary">Удалить</v-btn>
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
