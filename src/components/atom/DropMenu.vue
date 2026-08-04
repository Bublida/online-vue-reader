<script lang="ts" setup>
import { onClickOutside } from '@vueuse/core'
import { useTemplateRef } from 'vue'

type DropAlign =
  | 'center-bottom'
  | 'center-top'
  | 'center-left'
  | 'center-right'
  | 'bottom-left'
  | 'bottom-right'
  | 'top-left'
  | 'top-right'

const props = withDefaults(
  defineProps<{
    isOpen: boolean
    dropClass?: string
    dropStyle?: string
    align?: DropAlign
  }>(),
  {
    align: 'center-bottom',
  },
)

const alignClass: Record<DropAlign, { class: string; transition: string }> = {
  'bottom-left': { class: 'drop-bottom-left', transition: 'slide-top' },
  'bottom-right': { class: 'drop-bottom-right', transition: 'slide-top' },
  'center-bottom': { class: 'drop-center-bottom', transition: 'slide-top' },
  'center-left': { class: 'drop-center-left', transition: 'slide-right' },
  'center-right': { class: 'drop-center-right', transition: 'slide-left' },
  'center-top': { class: 'drop-center-top', transition: 'slide-bottom' },
  'top-left': { class: 'drop-top-left', transition: 'slide-bottom' },
  'top-right': { class: 'drop-top-right', transition: 'slide-bottom' },
}

const emits = defineEmits(['toggle'])

const menuRef = useTemplateRef('drop-menu')

onClickOutside(menuRef, () => {
  if (props.isOpen) {
    emits('toggle')
  }
})
</script>

<template>
  <div
    ref="drop-menu"
    class="drop_menu-wrapper"
    :class="[alignClass[align].class, dropClass]"
    :style="dropStyle"
  >
    <slot />
    <transition :name="alignClass[align].transition">
      <aside v-if="isOpen" class="drop_menu-container border shadow">
        <ul class="drop_menu-options">
          <slot name="options" />
        </ul>
      </aside>
    </transition>
  </div>
</template>

<style scoped>
.drop_menu-wrapper {
  position: relative;
  display: flex;
}

.drop_menu-container {
  position: absolute;
  width: fit-content;
  z-index: 10000;
  &::before {
    content: none;
  }
}

.drop_menu-options {
  padding-inline: 0.5rem;
  margin-block: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.drop-bottom-left {
  justify-content: end;
  .drop_menu-container {
    top: 100%;
  }
}
.drop-bottom-right {
  justify-content: start;
  .drop_menu-container {
    top: 100%;
  }
}
.drop-center-bottom {
  justify-content: center;
  .drop_menu-container {
    top: 100%;
  }
}
.drop-center-left {
  justify-content: start;
  align-items: center;
  .drop_menu-container {
    right: 100%;
  }
}
.drop-center-right {
  justify-content: start;
  align-items: center;
  .drop_menu-container {
    left: 100%;
  }
}
.drop-center-top {
  justify-content: center;
  .drop_menu-container {
    bottom: 100%;
  }
}
.drop-top-left {
  justify-content: end;
  .drop_menu-container {
    bottom: 100%;
  }
}
.drop-top-right {
  justify-content: start;
  .drop_menu-container {
    bottom: 100%;
  }
}
</style>
