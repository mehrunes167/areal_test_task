<script setup>
import { ref } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
const props = defineProps(['article'])
const title = ref(props.article ? props.article.title : '')
const text = ref(props.article ? props.article.text : '')
const emit = defineEmits(['save'])

const store = useStore()
const router = useRouter()
const createArticle = async () => {
  if (props.article) {
    // для создания или обновления статьи
    await store.dispatch('updateArticle', {
      id: props.article.id,
      title: title.value,
      text: text.value,
    })
    emit('save')
  } else {
    await store.dispatch('createArticle', {
      title: title.value,
      text: text.value,
    })
    router.push('/')
  }
}
</script>

<template>
  <v-sheet class="mx-auto">
    <v-form>
      <v-text-field v-model="title" label="Заголовок"></v-text-field>
      <v-textarea v-model="text" label="Напишите статью..."></v-textarea>
      <v-btn @click="createArticle" color="primary">Сохранить статью</v-btn>
    </v-form>
  </v-sheet>
</template>

<style scoped>
button {
  font-weight: bold;
}
</style>
