<script lang="ts" setup>
import { useUploadStore } from '@/stores/upload';
import type { IBook } from '@/types';
import BookCard from '@atoms/BookCard.vue';
import { IconPlus } from '@iconify-prerendered/vue-tabler';
const books: IBook[] = [
  {
    title: "1984",
    file: "",
    cover: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?w=300&h=450&fit=crop",
    description: "Антиутопический роман Джорджа Оруэлла о тоталитарном обществе",
    tags: ["антиутопия", "классика", "политика"],
    author: "Джордж Оруэлл"
  },
  {
    title: "Мастер и Маргарита",
    file: "",
    cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=450&fit=crop",
    description: "Роман Михаила Булгакова о дьяволе, посетившем Москву",
    tags: ["классика", "фантастика", "роман"],
    author: "Михаил Булгаков"
  },
  {
    title: "451 градус по Фаренгейту",
    file: "",
    cover: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=250&h=400&fit=crop",
    description: "Рэй Брэдбери о мире, где книги запрещены",
    tags: ["антиутопия", "классика"],
    author: "Рэй Брэдбери"
  },
  {
    title: "Алхимик",
    file: "",
    cover: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=280&h=420&fit=crop",
    description: "Притча Пауло Коэльо о поиске своей судьбы",
    tags: undefined,
    author: "Пауло Коэльо"
  },
  {
    title: "Над пропастью во ржи",
    file: "",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrbrnsWfGwikkkzmgPs8q26_cFNxQ8UPRU-DR5gs3guQ&s=10",
    tags: ["классика", "роман воспитания"],
    author: "Джером Сэлинджер"
  },
  {
    title: "Сто лет одиночества",
    file: "",
    cover: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=300&h=450&fit=crop",
    description: "Магический реализм Габриэля Гарсиа Маркеса",
    tags: ["магический реализм", "классика", "семейная сага"],
    author: "Габриэль Гарсиа Маркес"
  },
  {
    title: "Портрет Дориана Грея",
    file: "",
    cover: "https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?w=270&h=410&fit=crop",
    tags: ["классика", "философия"],
    author: "Оскар Уайльд"
  },
  {
    title: "Убить пересмешника",
    file: "",
    cover: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=290&h=430&fit=crop",
    description: "Роман Харпер Ли о расовой несправедливости",
    tags: ["классика", "драма"],
    author: "Харпер Ли"
  },
  {
    title: "Властелин колец",
    file: "",
    cover: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=320&h=480&fit=crop",
    description: "Эпическое фэнтези Дж. Р. Р. Толкина",
    tags: ["фэнтези", "эпос", "приключения", "классика"],
    author: "Дж. Р. Р. Толкин"
  },
  {
    title: "Маленький принц",
    file: "",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQixmWI3UP6n4WGD31_q3AqMA-ZFcoO01MNHFy8JGLYyfXiTRTu6tbpBxCF&s=10",
    tags: ["притча", "детская литература"],
    author: "Антуан де Сент-Экзюпери"
  },
  {
    title: "Фауст",
    file: "",
    cover: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=260&h=400&fit=crop",
    description: "Трагедия Иоганна Вольфганга фон Гёте",
    tags: ["классика", "драма", "философия"],
    author: "Иоганн Вольфганг фон Гёте"
  },
  {
    title: "Братья Карамазовы",
    file: "",
    cover: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=310&h=460&fit=crop",
    description: "Философский роман Фёдора Достоевского",
    tags: ["классика", "философия", "роман"],
    author: "Фёдор Достоевский"
  },
  {
    title: "Преступление и наказание",
    file: "",
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=450&fit=crop",
    description: "Психологический роман Фёдора Достоевского",
    tags: undefined,
    author: "Фёдор Достоевский"
  },
  {
    title: "Война и мир",
    file: "",
    cover: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=450&fit=crop",
    description: "Эпопея Льва Толстого о войне 1812 года",
    tags: ["история", "роман", "война", "классика"],
    author: "Лев Толстой"
  },
  {
    title: "Гарри Поттер и философский камень",
    file: "",
    cover: "https://images.unsplash.com/photo-1618666012174-83b441c0bc76?w=300&h=450&fit=crop",
    description: "Первая книга серии о юном волшебнике",
    tags: ["фэнтези", "молодёжная литература"],
    author: "Джоан Роулинг"
  },
  {
    title: "Дюна",
    file: "",
    cover: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=300&h=450&fit=crop",
    description: "Научно-фантастический роман Фрэнка Герберта",
    tags: ["научная фантастика", "космос", "политика", "экология"],
    author: "Фрэнк Герберт"
  },
  {
    title: "Автостопом по галактике",
    file: "",
    cover: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=300&h=450&fit=crop",
    description: "Юмористическая научная фантастика Дугласа Адамса",
    tags: ["юмор", "фантастика", "космос"],
    author: "Дуглас Адамс"
  }
];
</script>

<template>
   <div>
      <h1>Ваши книги</h1>
      <div class="book-container">
         <BookCard v-for="(book, index) in books" :key="index" :data="book" />
         <button @click="useUploadStore().openUpload" class="base borderless" style="width: 4rem;" data-title="Добавить книгу">
               <IconPlus data-icon="md"/>
         </button>
      </div>
   </div>
</template>

<style scoped>
.book-container {
   display: flex;
   flex-wrap: wrap;
   gap: 0.5rem;
}
</style>