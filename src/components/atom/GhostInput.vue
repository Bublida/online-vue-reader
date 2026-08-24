<script lang="ts" setup>
import { IconAsteriskSimple, IconX, IconUpload } from '@iconify-prerendered/vue-tabler';
import { rand } from '@vueuse/core';
import { computed, useTemplateRef, type InputHTMLAttributes, type InputTypeHTMLAttribute } from 'vue';

const model = defineModel<undefined | string | number | File>();

withDefaults(defineProps<{
   label: string
   required?: boolean
   disabled?: boolean
   placeholder?: string
   type?: InputTypeHTMLAttribute | 'textarea' | 'file-url'
   accept?: InputHTMLAttributes['accept']
}>(), {
   type: 'text',
});

const input = useTemplateRef('input');
const id = `ghost_input-${rand(0, 999999)}`;

const clear = () => model.value = undefined;

const handleFileChange = (event: Event) => {
   const target = event.target as HTMLInputElement;
   if (target.files && target.files.length > 0) {
      model.value = target.files[0];
   } else {
      model.value = undefined;
   }
};

const fileName = computed(() => {
   if (model.value instanceof File) {
      return model.value.name;
   }
   return 'Загрузить файл';
});
</script>

<template>
   <div class="ghost-input">
      <label :for="id">{{ label }} <span class="require-marker" v-if="required">
            <IconAsteriskSimple />
         </span></label>
      <slot :id="id">
         <textarea v-if="type === 'textarea'" class="base" :id="id" :required="required" :disabled="disabled"
            :placeholder="placeholder" v-model="(model as string)"></textarea>
         <input v-else-if="type !== 'file' && type !== 'file-url'" ref="input" :type="type" class="base" :id="id" :required="required"
            :disabled="disabled" :placeholder="placeholder" v-model="model">
         <div v-else class="file-container">
            <input ref="input" type="file" :id="id" :required="required" :disabled="disabled" :accept="accept"
               style="display: none;" @change="handleFileChange">
               <button v-if="typeof model !== 'string' || !model" class="base" style="width: 100%;" @click.prevent="input?.click()">
                <IconUpload class="icon"/>
                {{ fileName }}
              </button>
               <input v-if="type === 'file-url' && (typeof model === 'string' || !model)" v-model="(model as string)" style="width: 100%;" class="base" type="text" :required="required" :disabled="disabled" placeholder="https://...">
            <button v-if="model" class="base" @click.prevent="clear" data-title="Очистить">
               <IconX data-icon="xsm" />
            </button>
         </div>
      </slot>
   </div>
</template>

<style scoped>
label {
   font-size: 0.8rem;
   position: relative;
   top: 0.2rem;
   left: 0.5rem;
   cursor: pointer;
}

.ghost-input {
   outline: var(--border-base);
   outline-color: transparent;
   outline-offset: 1rem;
   display: flex;
   flex-direction: column;
   gap: 0.5rem;
   border-radius: var(--border-rad);
   padding: 0.25rem;

   &:hover {
      background-color: var(--color-black-smooth);

      .require-marker {
         color: var(--color-black);
      }
   }
}

.require-marker {
   font-size: smaller;
   color: var(--color-primary-groove);
}

textarea {
   resize: none;
   height: 5rem;
}

.file-container {
   display: flex;
   gap: 0.2rem;
}
</style>
