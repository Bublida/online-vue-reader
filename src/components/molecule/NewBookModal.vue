<script lang="ts" setup>
import { useUploadStore } from '@stores/upload';
import ModalComponent from '@atoms/ModalComponent.vue'
import GhostInput from '@atoms/GhostInput.vue'
import TagInput from '@atoms/TagInput.vue'

const uploadStore = useUploadStore();
</script>

<template>
  <ModalComponent
    modal-title="Добавление книги"
    :is-open="uploadStore.isUploadOpen"
    @close="uploadStore.closeUpload"
    close-button
  >
    <form class="form_add" @submit.prevent="uploadStore.handleAdd()">
      <GhostInput v-model="uploadStore.data.title" label="Название книги" required />
      <GhostInput
        v-model="uploadStore.file"
        type="file"
        label="Файл книги"
        accept=".md,.epub,.fb2,.txt,.pdf"
        required
      />
      <GhostInput v-model="uploadStore.data.author" label="Автор" />
      <GhostInput v-model="uploadStore.data.description" type="textarea" label="Описание книги" />
      <GhostInput label="Теги">
        <TagInput style="width: 100%" />
      </GhostInput>
      <GhostInput
        label="Обложка книги"
        v-model="uploadStore.cover"
        type="file-url"
        accept="image/*"
      />
    </form>
    <template #options>
      <button
        class="base prime"
        @click="uploadStore.handleAdd()"
        :disabled="!uploadStore.possibiltyHandle"
      >
        Добавить
      </button>
    </template>
  </ModalComponent>
</template>
