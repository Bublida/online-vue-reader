import { defineStore } from "pinia";
import { computed, ref } from "vue";
import type { IBook } from "@/types";

export const useBookStore = defineStore("books", () => {

  const books = ref<IBook[]>([
    {
      id: 0,
      title: "Мастер и Маргарита",
      file: "https://rus-center.lgaki.info/wp-content/uploads/2022/03/bulgakov_master-i-margarita.pdf",
      cover: "https://avatars.mds.yandex.net/get-mpic/18915971/2a0000019d92143fcd0ee9185bf2f6e0193f/orig",
      description: "Роман Михаила Булгакова о дьяволе, посетившем Москву",
      tags: ["классика", "фантастика", "роман"],
      author: "Михаил Булгаков"
    },
    {
      id: 2,
      title: "1984",
      file: "",
      // cover: "https://content.img-gorod.ru/pim/products/images/2b/5d/0199ea1b-a726-7c8b-a53b-e78de4f12b5d.jpg",
      description: "Антиутопический роман Джорджа Оруэлла о тоталитарном обществе",
      tags: ["антиутопия", "классика", "политика"],
      author: "Джордж Оруэлл"
    },
    {
      id: 23,
      title: "451 градус по Фаренгейту",
      file: "",
      cover: "https://i.pinimg.com/originals/1d/a5/9c/1da59c03ce0897f2d49365ad56c1d5e6.jpg?nii=t",
      description: "Рэй Брэдбери о мире, где книги запрещены",
      tags: ["антиутопия", "классика"],
      author: "Рэй Брэдбери"
    },
    {
      id: 41,
      title: "Алхимик",
      file: "",
      cover: "https://static.onlinetrade.ru/img/items/b/kniga_alkhimik_koelo_p_1652282370_1.jpg",
      description: "Притча Пауло Коэльо о поиске своей судьбы",
      tags: undefined,
      author: "Пауло Коэльо"
    },
    {
      id: 13,
      title: "Над пропастью во ржи",
      file: "",
      cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrbrnsWfGwikkkzmgPs8q26_cFNxQ8UPRU-DR5gs3guQ&s=10",
      tags: ["классика", "роман воспитания"],
      author: "Джером Сэлинджер"
    },
    {
      id: 84,
      title: "Сто лет одиночества",
      file: "",
      cover: "https://content.img-gorod.ru/pim/products/images/d4/d9/0199eab7-e583-7372-9fac-b837fa05d4d9.jpg",
      description: "Магический реализм Габриэля Гарсиа Маркеса",
      tags: ["магический реализм", "классика", "семейная сага"],
      author: "Габриэль Гарсиа Маркес"
    },
    {
      id: 4,
      title: "Портрет Дориана Грея",
      file: "",
      cover: "https://ndc.book24.ru/resize/820x1180/pim/products/images/bd/b1/018ed6c2-1aca-7843-8a27-66da88cdbdb1.jpg",
      tags: ["классика", "философия"],
      author: "Оскар Уайльд"
    },
    {
      id: 953,
      title: "Убить пересмешника",
      file: "",
      cover: "https://content.img-gorod.ru/pim/products/images/28/f7/0197009a-018a-7327-870f-fec3ef3f28f7.jpg",
      description: "Роман Харпер Ли о расовой несправедливости",
      tags: ["классика", "драма"],
      author: "Харпер Ли"
    },
    {
      id: 5982,
      title: "Властелин колец",
      file: "",
      cover: "https://s2.stc.all.kpcdn.net/putevoditel/projectid_534672/images/tild3430-6431-4531-a431-366235386439__14.jpg",
      description: "Эпическое фэнтези Дж. Р. Р. Толкина",
      tags: ["фэнтези", "эпос", "приключения", "классика"],
      author: "Дж. Р. Р. Толкин"
    },
    {
      id: 2351,
      title: "Маленький принц",
      file: "",
      cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQixmWI3UP6n4WGD31_q3AqMA-ZFcoO01MNHFy8JGLYyfXiTRTu6tbpBxCF&s=10",
      tags: ["притча", "детская литература"],
      author: "Антуан де Сент-Экзюпери"
    },
    {
      id: 2351,
      title: "Маленький принц",
      file: "",
      cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQixmWI3UP6n4WGD31_q3AqMA-ZFcoO01MNHFy8JGLYyfXiTRTu6tbpBxCF&s=10",
      tags: ["притча", "детская литература"],
      author: "Антуан де Сент-Экзюпери"
    },
    {
      id: 2351,
      title: "Маленький принц",
      file: "",
      cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQixmWI3UP6n4WGD31_q3AqMA-ZFcoO01MNHFy8JGLYyfXiTRTu6tbpBxCF&s=10",
      tags: ["притча", "детская литература"],
      author: "Антуан де Сент-Экзюпери"
    },
    {
      id: 9090,
      title: "Фауст",
      file: "",
      cover: "https://avatars.mds.yandex.net/get-mpic/14775361/2a000001988cd59472460bc7e54213838c91/orig",
      description: "Трагедия Иоганна Вольфганга фон Гёте",
      tags: ["классика", "драма", "философия"],
      author: "Иоганн Вольфганг фон Гёте"
    },
    {
      id: 4123,
      title: "Братья Карамазовы",
      file: "",
      cover: "https://avatars.mds.yandex.net/get-mpic/4011308/img_id1033747665466795737.jpeg/orig",
      description: "Философский роман Фёдора Достоевского",
      tags: ["классика", "философия", "роман"],
      author: "Фёдор Достоевский"
    },
    {
      id: 42455,
      title: "Преступление и наказание",
      file: "",
      cover: "https://content.img-gorod.ru/pim/products/images/cc/b2/018f5cde-05ff-7ae4-a522-01318deeccb2.jpg",
      description: "Психологический роман Фёдора Достоевского",
      tags: undefined,
      author: "Фёдор Достоевский"
    },
    {
      id: 2414,
      title: "Война и мир",
      file: "",
      cover: "https://str-cnt-pub.stroki.mts.ru/str-cnt/content-soyuz/TextBook/Cover/soyuz_9785604916889_9785604916889_large.jpg",
      description: "Эпопея Льва Толстого о войне 1812 года",
      tags: ["история", "роман", "война", "классика"],
      author: "Лев Толстой"
    },
    {
      id: 123134,
      title: "Гарри Поттер и философский камень",
      file: "",
      cover: "https://upload.wikimedia.org/wikipedia/ru/b/b4/Harry_Potter_and_the_Philosopher%27s_Stone_—_movie.jpg",
      description: "Первая книга серии о юном волшебнике",
      tags: ["фэнтези", "молодёжная литература"],
      author: "Джоан Роулинг"
    },
    {
      id: 7853,
      title: "Дюна",
      file: "",
      cover: "https://images.cybersport.ru/images/as-is/plain/f9/f96851fd-0a62-40b8-9739-f3ad40669a54.jpg@jpg",
      description: "Научно-фантастический роман Фрэнка Герберта",
      tags: ["научная фантастика", "космос", "политика"],
      author: "Фрэнк Герберт"
    },
    {
      id: 534,
      title: "Автостопом по галактике",
      file: "",
      cover: "https://avatars.mds.yandex.net/get-mpic/5173454/img_id6622612695195363911.jpeg/orig",
      description: "Юмористическая научная фантастика Дугласа Адамса",
      tags: ["юмор", "фантастика", "космос"],
      author: "Дуглас Адамс"
    }
  ]);

  const colBooks = ref<IBook[][]>([])

  const tips = ref<string[]>([]);

  const favIds = ref<IBook['id'][]>([])
  const favBooks = computed(() => {
    return books.value.filter(v => favIds.value.findIndex(id => id === v.id) !== -1)
  })
  const addFav = async (id: number) => {
    if (!favIds.value.some(v => v === id)) favIds.value.push(id)
  }
  const delFav = async (id: number) => {
    console.log(favIds.value)
    favIds.value = favIds.value.filter(v => v !== id)
    console.log(favIds.value)
  }

  return {
    books,
    favBooks,
    addFav,
    delFav,
    favIds,
    tips
  }
})
