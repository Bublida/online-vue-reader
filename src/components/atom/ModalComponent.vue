<script lang="ts" setup>
import { IconX } from '@iconify-prerendered/vue-tabler';
import { onClickOutside, useScrollLock } from '@vueuse/core';
import { useTemplateRef, watch } from 'vue';

const props = defineProps<{
   isOpen: boolean,
   modalTitle?: string
   closeButton?: boolean
}>();

const isLocked = useScrollLock(document.body);

watch(() => props.isOpen, (newV) => {
  isLocked.value = newV;
}, { immediate: true });

const emits = defineEmits(['close']);
const modal = useTemplateRef('modal-window');

onClickOutside(modal, () => emits('close'))
</script>

<template>
   <transition name="fade">
      <teleport to='body'>
         <div class="modal" v-if="isOpen">
            <div class="modal-body block" style="box-shadow: none;" ref="modal-window">
               <h1 class="modal-title" v-if="modalTitle">{{ modalTitle }}</h1>
               <button v-if="closeButton" class="base borderless close-button" @click="$emit('close')">
                  <IconX data-icon />
               </button>
               <div class="modal-content">
                  <slot />
               </div>
               <div class="modal-bottom">
                  <slot name="options">
                     <button class="base" @click="$emit('close')">Закрыть</button>
                  </slot>
               </div>
            </div>
         </div>
      </teleport>
   </transition>
</template>

<style scoped>
.modal {
   position: fixed;
   inset: 0;
   display: flex;
   align-items: center;
   justify-content: center;
   z-index: 1000;
   backdrop-filter: blur(0.2rem);

   &::before {
      content: '';
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
   }
}

.modal-title {
   margin: 0;
   font-size: larger;
   margin-bottom: 1.5rem;
   font-weight: 500;
}

.modal-body {
   display: grid;
   grid-template-rows: 1fr auto auto;
   position: relative;
   z-index: 1;
   max-width: 90%;
   max-height: 90%;
   min-width: 20%;
   min-height: 10%;
   overflow: auto;
   padding: 1.5rem;
}

.modal-content {
   &:first-child {
      grid-row: span 2; 
   }
}

.modal-bottom {
   padding-top: 1rem;
   position: relative;
   top: 0.75rem;
   left: 0.75rem;
   display: flex;
   gap: 0.25rem;
   justify-content: end;
}

.close-button {
   position: absolute;
   top: 1rem;
   right: 1rem;
}
</style>