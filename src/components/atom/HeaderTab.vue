<template>
  <header class="dot-bg">
    <slot name="before" />
    <nav class="main-block">
      <slot name="main" />
    </nav>
    <div class="additional-container border shadow">
      <nav class="additional-block">
        <slot name="additional"></slot>
      </nav>
    </div>
    <slot name="after" />
  </header>
</template>

<style scoped>
header {
  position: sticky;
  top: 0;
  padding-block: 0.75rem;
  height: 3rem;
  z-index: 1000;
}

header,
.main-block {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
}

.additional-block {
  display: flex;
  gap: 0.2rem;
  position: relative;
  justify-items: center;
  align-items: center;
  height: 100%;
  padding-inline: 0.4rem;
}
</style>
