<script lang="ts" setup>
import { IconX } from '@iconify-prerendered/vue-tabler';
import { onClickOutside } from '@vueuse/core';
import { useTemplateRef, watch } from 'vue';

const props = defineProps<{
   isOpen: boolean,
   modalTitle?: string
   closeButton?: boolean
}>();

watch(() => props.isOpen, (_, newV) => {
   if(newV) {
      document.body.style.overflow = '';
   } else {
      document.body.style.overflow = 'hidden';
   }
})

const emits = defineEmits(['close']);
const modal = useTemplateRef('modal-window');

onClickOutside(modal, () => emits('close'))
</script>

<template>
   <transition name="fade">
      <div class="modal" v-if="isOpen">
         <div class="modal-body block" style="box-shadow: none;" ref="modal-window">
            <h1 class="modal-title" v-if="modalTitle">{{ modalTitle }}</h1>
            <button v-if="closeButton" class="base borderless close-button" @click="$emit('close')">
               <IconX data-icon/>
            </button>
            <slot />
            <div class="modal-bottom">
               <slot name="options">
                  <button class="base" @click="$emit('close')">Закрыть</button>
               </slot>
            </div>
         </div>
      </div>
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

   &::before {
      content: '';
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      backdrop-filter: blur(0.2rem);
   }
}

.modal-title {
   margin: 0;
   font-size: larger;
   margin-bottom: 1.5rem;
   font-weight: 500;
   /* padding-inline: 1rem;
   padding-block: 0.75rem; */
}

.modal-body {
   position: relative;
   z-index: 1;
   max-width: 90%;
   max-height: 90%;
   min-width: 20%;
   min-height: 20%;
   overflow: auto;
   padding: 1.5rem;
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