<script lang="ts" setup>
import { books } from '@/books';
import type { IBook } from '@/types';
import { ref } from 'vue';

const book = ref<IBook>(books.value[0] as IBook);

</script>

<template>
   <div>
      <p>чтение</p>
      <div class="reader-container">
         <pre>{{ book }}</pre>
      </div>
   </div>
</template>

<style scoped>
.reader-container {}
</style>