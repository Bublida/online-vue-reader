<script lang="ts" setup>
import type { IBook } from '@/types';
import { IconEdit, IconX } from '@iconify-prerendered/vue-tabler';
import ModalComponent from './ModalComponent.vue';
import { ref } from 'vue';

defineProps<{
   data: IBook
}>();

//? Отрефакторить в стор
const editOpen = ref(false);
const closeEdit = () => editOpen.value = false
const openEdit = () => editOpen.value = true

defineEmits(['close']);
</script>

<template>
   <div class="card-popover block">
      <img v-if="data.cover" :src="data.cover" :alt="`Обложка книги '${data.title}'`" class="pop-cover border" />
      <div class="pop-title_container">
         <h3 class="pop-title">{{ data.title }}</h3>
         <p v-if="data.author" class="author">{{ data.author }}</p>
      </div>
      <nav class="btn-menu">
         <button @click="$emit('close')" class="btn-x base borderless" data-title="Закрыть">
            <IconX data-icon="sm" />
         </button>
         <button @click="openEdit" class="btn-x base borderless" data-title="Редактировать">
            <IconEdit data-icon="sm" />
         </button>
      </nav>

      <ModalComponent :is-open="editOpen" modal-title="Редактирование книги" @close="closeEdit" close-button>
         <form class="form_add" @submit.prevent="">
            <!-- <div class="form-section"> -->
            <GhostInput label="Название книги" required />
            <GhostInput type="file" label="Файл книги" accept=".md,.epub,.fb2,.txt,.pdf" required />
            <GhostInput type="textarea" label="Описание книги" />
            <GhostInput label="Теги">
               <TagInput style="width: 20rem;" />
            </GhostInput>
            <GhostInput label="Обложка книги" type="file" accept="image/*" />
         </form>
         <template #options>
            <button class="base prime" @click="() => { }" :disabled="false">Добавить</button>
         </template>
      </ModalComponent>
   </div>

</template>

<style scoped>
.card-popover {
   z-index: 10;
   position: absolute;
   min-width: 25rem;
   height: 115%;
   display: grid;
   gap: 1rem;
   grid-template-columns: auto 1fr auto;
}

.pop-cover {
   height: 10rem;
}


.pop-title_container {
   padding-top: 0.5rem;
   width: 100%;

   .pop-title {
      margin: 0;
   }

   .author {
      margin-top: 0.5rem;
      color: var(--color-black-smooth);
   }
}

.btn-menu {
   display: flex;
   flex-direction: column;
}
</style>