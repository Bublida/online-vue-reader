<script setup lang="ts">
import { useToggle } from '@vueuse/core';
import HoverWrapper from '@atoms/HoverWrapper.vue';

const [val, toggler] = useToggle(false);
</script>

<template>
  <h1>Кнопки</h1>
  <div class="template-container">
    <button class="base ">Базовая кнопка</button>
    <button class="base prime">Выделенная кнопка</button>
    <button class="base outline">Рамочная кнопка</button>
    <button class="base " disabled>Выключеная кнопка</button>
    <button class="base warning">Тревожная кнопка</button>
    <button class="base danger">Опасная кнопка</button>
    <button class="base ">
      <div class="icon">🍕</div>
      С иконкой
    </button>
    <button class="base ">
      <div class="icon top large">🍔</div>
      С иконкой
    </button>
    <button class="base " v-tooltip="'Это реально хлеб'">
      <div class="icon large">🍞</div>
    </button>
    <button class=" ">Не стилизованная</button>
    <button class="base " v-tooltip="'Очень крутое описание кнопки!'">С описанием</button>
    <button class="base toggle" :data-toggle="val" @click="toggler()"></button>
  </div>
  <h1>Строки ввода</h1>
  <div class="template-container">
    <input class="base " type="text" placeholder="Обычный ввод">
    <input class="base " type="text" placeholder="Свалидированный ввод" data-valid="Текст валидации">
    <input class="base " type="text" placeholder="Обязательный ввод" required>
    <input class="base " type="text" placeholder="Выключенный ввод" disabled>
    <input class="base " type="number">
    <input class="base " type="password" placeholder="Пароль">
    <input class="base " type="email" placeholder="Почта">
    <input class="base " type="date">
    <input class="base " type="color">
    <textarea class="base " placeholder="Большой текст"></textarea>
    <select class="base ">
      <option>Опционный выбор</option>
      <option disabled>Выключенный</option>
      <option>Ещё опция</option>
    </select>
    <input class="base " type="checkbox">
    <input class="base " type="checkbox" checked>
    <input class="base toggle" type="checkbox">
    <input class="base " type="radio" name="d" checked>
    <input class="base " type="radio" name="d">
    <input class="base " type="radio" name="d">
  </div>
  <h1>Модалка **WIP**</h1>
  <div class="template-container">
    <button class="base prime">Открыть модалку</button>
  </div>
  <h1>Hover component</h1>
  <div class="template-container">

    <HoverWrapper style="border-radius: var(--border-rad);">
      <div class="block" style="height: 10rem; width: 10rem;">
        Test text
      </div>
      <template #overlay>
        <div style="display: flex; gap: 0.5rem; flex-direction: column;">
          <button class="base">Test button</button>
          <button class="base">Test button</button>
        </div>
      </template>
    </HoverWrapper>

  </div>

</template>

<style scoped>
.template-container{
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}
</style>
