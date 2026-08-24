import { computed, reactive, ref, shallowRef } from 'vue'
import { defineStore } from 'pinia'
// import { useFileStorage } from '@composables/useFileStorage'
import { books } from '@/books'
import type { IBook } from '@/types'

interface EditData {
  title: IBook['title']
  description: IBook['description']
  tags: IBook['tags']
  author: IBook['author']
}

export const useBookEditStore = defineStore('book-edit', () => {
  const data = reactive<EditData>({
    title: '',
    description: '',
    tags: [],
    author: ''
  })

  const isUploadOpen = ref(false)
  const closeUpload = () => (isUploadOpen.value = false)
  const openUpload = () => (isUploadOpen.value = true)

  const isEditOpen = ref(false)
  const closeEdit = () => {
    clear();
    isEditOpen.value = false
  }
  const openEdit = (_data: IBook) => {
    data.author = _data.author;
    data.title = _data.title;
    data.description = _data.description;
    data.tags = _data.tags;
    file.value = _data.file;
    cover.value = _data.cover;

    isEditOpen.value = true
  }

  const file = shallowRef<IBook['file'] | undefined>()
  const cover = shallowRef<IBook['cover'] | undefined>()
  const possibiltyHandle = computed(() => data.title !== '' && !!file.value)

  //? Максимальная длина кол-ва тегов у книги
  const maxTagLength = 10;

  // const { saveFile } = useFileStorage()

  const addTag = (tag: string) => {
    if (checkUnique(tag) && checkLength() && data.tags) {
      data.tags.push(tag)
    }
  }

  const removeTag = (tag: string) => {
    if (data.tags) {
      data.tags = data.tags.filter((t) => t !== tag)
    }
  }

  const handleAdd = () => {
    handle(async () => {
      try {
        // Генерируем уникальный ID на основе времени и случайного числа
        const uniqueId = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`

        // console.log(`Сохранение файла: ${file.value?.name} с ID: ${uniqueId}`)
        // await saveFile(uniqueId, file.value)

        console.dir({ ...data, file: file.value, cover: cover.value })
        books.value.push({
          title: data.title,
          file: file.value as File,
          cover: cover.value,
          description: data.description,
          tags: data.tags,
          author: data.author
        })
        closeUpload()
        clear()
      } catch (e) {
        console.error('Ошибка сохранения:', e)
        alert('Не удалось сохранить файл')
      }
    })
  }

  const handleEdit = () => {
    handle(async () => {
      console.log('Отредактировано!')
    })
  }

  const handle = (func: () => void) => {
    if (possibiltyHandle.value && file.value) {
      func()
    }
  }

  const checkUnique = (tag: string) => data.tags && !data.tags.includes(tag)
  const checkLength = () => data.tags && data.tags.length <= maxTagLength;

  const clear = () => {
    const reserve = { ...data }
    data.title = ''
    data.description = ''
    data.tags = []
    data.author = ''
    file.value = undefined
    cover.value = undefined
    return reserve
  }

  return {
    data,
    file,
    handleAdd,
    clear,
    addTag,
    removeTag,
    checkUnique,
    checkLength,
    possibiltyHandle,
    cover,
    isUploadOpen,
    openUpload,
    closeUpload,
    isEditOpen,
    openEdit,
    closeEdit
  }
})
