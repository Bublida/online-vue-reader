<template>
   <header>
      <nav class="main-block">
         <slot name="main" />
      </nav>
      <div class="additional-container border shadow">
         <nav class="additional-block">
            <slot name="additional"></slot>
         </nav>
      </div>
   </header>
</template>

<style scoped>
header {
   position: sticky;
   top: 0;
   padding-block: 0.75rem;
   height: 3rem;
   backdrop-filter: blur(0.35rem);
   z-index: 11;
   &::after{
      content: '';
      position: absolute;
      opacity: 20%;
      width: 100%;
      height: 100%;
      top: 0;
      z-index: -1;
      background: radial-gradient(var(--color-black) 50%, transparent 60%);
      background-size: 5px 5px;
      background-position: center;
      background-repeat: repeat;
   }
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
