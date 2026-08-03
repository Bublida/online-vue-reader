<script lang="ts" setup>
import type { IBook } from '@/types';
import BookCard from '@atoms/BookCard.vue';
import { IconPlus } from '@iconify-prerendered/vue-tabler';
const books: IBook[] = [
   {
      title: "Вы, конечно, шутите, мистер Фейнман!",
      file: '',
      cover: 'https://glstatic.rg.ru/uploads/images/2016/04/19/61c012a02e0e5d8.jpg'
   },
   {
      title: "Приключения Какашки",
      file: '',
      cover: 'https://ficwriter.info/images/Pictures_for_Articles/Main/tn.jpg'
   },
   {
      title: "Приключения Какашки",
      file: '',
      cover: 'https://ficwriter.info/images/Pictures_for_Articles/Main/tn.jpg'
   },
   {
      title: "Зверский детектив",
      file: '',
      cover: 'https://www.moscowbooks.ru/image/book/639/orig/i639188.jpg?cu=20180101000000'
   },
   {
      title: "Приключения Какашки",
      file: '',
      cover: 'https://ficwriter.info/images/Pictures_for_Articles/Main/tn.jpg'
   },
   {
      title: "Приключения Какашки",
      file: '',
      cover: 'https://ficwriter.info/images/Pictures_for_Articles/Main/tn.jpg'
   },
]
</script>

<template>
   <div>
      <h1>Ваши книги</h1>
      <div class="book-container">
         <BookCard v-for="(book, index) in books" :key="index" :data="book" />
         <button class="base borderless" style="width: 4rem;" data-title="Добавить книгу">
               <IconPlus data-icon="md"/>
         </button>
      </div>
   </div>
</template>

<style scoped>
.book-container {
   display: flex;
   flex-wrap: wrap;
   gap: 0.5rem;
}
</style>