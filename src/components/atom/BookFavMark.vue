<script lang="ts" setup>
import { useDraggable } from '@vueuse/core'
import { ref } from 'vue'

const props = withDefaults(
  defineProps<{
    maxDraggable?: number
  }>(),
  {
    maxDraggable: 50,
  },
)

const emits = defineEmits(['onPushEnd'])

const maxLength = `-${props.maxDraggable}px`
const favRef = ref<HTMLDivElement>()
let favInitPos = 0
useDraggable(favRef, {
  axis: 'y',
  stopPropagation: true,
  onStart(_, ev) {
    favInitPos = ev.clientY
    if (favRef.value)
      favRef.value.style = `padding-top: ${props.maxDraggable + 12}px; top: ${maxLength};`
  },
  onMove(_, ev) {
    const length = ev.clientY - favInitPos
    console.log(length)
    if (favRef.value && length <= props.maxDraggable && length >= 0) {
      favRef.value.style.top = `${length - props.maxDraggable}px`
      favRef.value.style.cursor = 'grabbing'
    }
  },
  onEnd(_, ev) {
    ev.preventDefault();
    ev.stopImmediatePropagation();
    ev.stopPropagation()
    if (favRef.value) {
      favRef.value.style.top = maxLength
      favRef.value.style.cursor = 'grab'
      if (ev.clientY - favInitPos >= props.maxDraggable) {
        emits('onPushEnd')
      }
    }
  },
})
</script>

<template>
  <div class="fav-icon" ref="favRef" v-tooltip="'Потяните, чтобы убрать из избранного'">
    <slot />
  </div>
</template>

<style scoped>
.fav-icon {
  z-index: 100;
  position: absolute;
  color: var(--color-primary);
  font-size: large;
  border: var(--border-base);
  border-top: none;
  padding-block: 0.75rem 0.25rem;
  padding-inline: 0.5rem;
  border-bottom-left-radius: var(--border-rad);
  border-bottom-right-radius: var(--border-rad);
  background: var(--color-white);
  right: 0.5rem;
  cursor: grab;
  &:hover {
    background: var(--color-black-smooth);
    color: var(--color-white);
  }
}
</style>
