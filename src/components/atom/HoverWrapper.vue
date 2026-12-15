<script lang="ts" setup>
import type { ClassValue } from 'vue'

defineEmits(['overlay-click'])

defineProps<{
  overlayStyle?: ClassValue
}>()
</script>
<template>
  <div class="wrapper">
    <slot />
    <div class="overlay-wrapper" @click="$emit('overlay-click')">
      <div class="overlay" :style="overlayStyle">
        <slot name="overlay" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.wrapper {
  position: relative;
  display: flex;
  &:first-child:hover .overlay-wrapper {
    opacity: 100%;
  }
  overflow: hidden;
  height: fit-content;
}

.overlay-wrapper {
  opacity: 0;
  position: absolute;
  bottom: 0;
  width: 100%;
  padding-top: 8rem;
  transition: opacity 0.2s ease;
  background: linear-gradient(
    to top,
    color-mix(var(--color-const-black) 80%, transparent),
    transparent
  );
  * {
    color: var(--color-const-white);
  }
}

.overlay {
  padding-bottom: 0.6rem;
  margin-inline: 0.6rem;
  user-select: none;
}
</style>
