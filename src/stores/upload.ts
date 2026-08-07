import { computed, reactive, ref, shallowRef } from 'vue'
import { defineStore } from 'pinia'
import { useFileStorage } from '@composables/useFileStorage'
import { books } from '@/books'
import type { IBook } from '@/types'

interface UploadData {
  title: IBook['title']
  description: IBook['description']
  tags: IBook['tags']
  author: IBook['author']
}

export const useUploadStore = defineStore('upload', () => {
  const data = reactive<UploadData>({
    title: '',
    description: '',
    tags: [],
  })

  const isUploadOpen = ref(false)
  const closeUpload = () => (isUploadOpen.value = false)
  const openUpload = () => (isUploadOpen.value = true)

  const file = shallowRef<IBook['file'] | undefined>()
  const cover = shallowRef<IBook['cover'] | undefined>()
  const possibiltyHandle = computed(() => data.title !== '' && !!file.value)

  //? Максимальная длина кол-ва тегов у книги
  const maxTagLength = 10;

  const { saveFile } = useFileStorage()

  const addTag = (tag: string) => {
    if (checkUnique(tag) && checkLength()) {
      data.tags.push(tag)
    }
  }

  const removeTag = (tag: string) => {
    data.tags = data.tags.filter((t) => t !== tag)
  }

  const handleAdd = async (cb?: () => void) => {
    handle(async () => {
      try {
        // Генерируем уникальный ID на основе времени и случайного числа
        const uniqueId = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`

        console.log(`Сохранение файла: ${file.value?.name} с ID: ${uniqueId}`)
        // await saveFile(uniqueId, file.value)

        console.dir({ ...data, file: file.value, cover: cover.value })
        books.value.push({
          title: data.title,
          file: file.value as File,
          cover: cover.value,
          description: data.description,
          tags: data.tags 
        })
        // Здесь можно сохранить связь между uniqueId и данными из data (title, tags)
        // Например, в другом сторе или в том же IndexedDB

        if (cb) cb()
        clear()
      } catch (e) {
        console.error('Ошибка сохранения:', e)
        alert('Не удалось сохранить файл')
      }
    })
  }

  const handleEdit = async () => {
    handle(async () => {

    })
  }

  const handle = (func: () => void) => {
    if (possibiltyHandle.value && file.value) {
      func()
    }
  }

  const checkUnique = (tag: string) => !data.tags.includes(tag)
  const checkLength = () => data.tags.length <= maxTagLength;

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
  }
})
