<script lang="ts" setup>
import { useConfirmStore } from '@stores/confirm';
import { storeToRefs } from 'pinia';
import ModalComponent from '@atoms/ModalComponent.vue';

const store = useConfirmStore();
const { isOpen, data } = storeToRefs(store);
</script>

<template>
   <ModalComponent :is-open="isOpen" :title="data?.title">
      <p>{{ data?.text }}</p>
      <template #options>
         <button class="base" @click="store.close(false)">{{ data?.actions.cancel }}</button>
         <button class="base prime" @click="store.close(true)">{{ data?.actions.ok }}</button>
      </template>
   </ModalComponent>
</template>