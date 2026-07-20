<script lang="ts" setup>
import { onClickOutside } from '@vueuse/core';
import { useTemplateRef } from 'vue';

const props = defineProps<{
   isOpen: boolean,
   dropClass?: string,
   dropStyle?: string
}>();

const emits = defineEmits(['toggle']);

const menuRef = useTemplateRef('drop-menu')

onClickOutside(menuRef, () => {
   if(props.isOpen){
      emits('toggle');
   }
})
</script>

<template>
   <div ref="drop-menu" style="position: relative;">
      <slot />
      <transition name="slide-top">
         <aside v-if="isOpen" class="drop_menu-container border shadow" :class="dropClass" :style="dropStyle">
            <ul class="drop_menu-options">
               <slot name="options" />
            </ul>
         </aside>
      </transition>
   </div>
</template>

<style scoped>
.drop_menu-container {
   position: absolute;
   display: grid;
   grid-template-rows: repeat(2, auto);
   top: 150%;
   left: -50%;
   width: fit-content;

   &::before {
      content: none;
   }
}

/* .drop_menu-arrow {

} */

.drop_menu-options {
   padding-inline: 0.5rem;
   margin-block: 0.5rem;
   display: flex;
   flex-direction: column;
   gap: 0.5rem;
}
</style>