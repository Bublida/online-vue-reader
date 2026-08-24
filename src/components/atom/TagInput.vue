<script lang="ts" setup>
import { useBookEditStore } from '@stores/book-edit';
import { IconPlus } from '@iconify-prerendered/vue-tabler';
import { ref, useTemplateRef } from 'vue';

const text = ref('');
const input = useTemplateRef('input');

const uploadStore = useBookEditStore();

const handleAddTag = () => {
   uploadStore.addTag(text.value);
   text.value = '';
}

</script>

<template>
   <form @submit.prevent="handleAddTag" @click="input?.focus()">
      <div class="tag-container">
         <transition-group name="fade">
            <div class="tag" v-for="(tag, idx) in uploadStore.data.tags" style="position: relative;" :key="idx"
               :data-title="`Удалить тег`" @click.stop="uploadStore.removeTag(tag)">{{ tag }}</div>
         </transition-group>
      </div>
      <div class="tag_input-container">
         <input ref="input" type="text" maxlength="25" style="width: 100%;" class="base" v-model="text"
            :disabled="!uploadStore.checkLength()">
         <button v-if="text.length > 0 && uploadStore.checkUnique(text)" class="base borderless add_button"
            style="padding:0;" data-title="Добавить" @click.stop="uploadStore.addTag(text)">
            <IconPlus data-icon />
         </button>
      </div>
   </form>
</template>

<style scoped>
.tag_input-container {
   display: flex;
   position: relative;
}

.tag-container {
   display: flex;
   gap: 0.2rem;
   flex-wrap: wrap;
   margin-bottom: 0.2rem;
   width: 100%;
}

.add_button {
   width: 1.75rem;
   height: 1.75rem;
   position: absolute;
   right: 0.2rem;
   top: 0.2rem;
}
</style>
