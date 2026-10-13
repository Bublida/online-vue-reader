import { computed, reactive, ref, shallowRef } from 'vue'
import { defineStore } from 'pinia'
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
    author: ''
  })

  const isUploadOpen = ref(false)
  const closeUpload = () => (isUploadOpen.value = false)
  const openUpload = () => (isUploadOpen.value = true)

  const file = shallowRef<IBook['file'] | undefined>()
  const cover = shallowRef<IBook['cover'] | undefined>()
  const possibiltyHandle = computed(() => data.title !== '' && !!file.value)

  //? Максимальная длина кол-ва тегов у книги
  const maxTagLength = 10;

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

        console.dir({ ...data, file: file.value, cover: cover.value })
        // books.value.push({
        //   title: data.title,
        //   file: file.value as File,
        //   cover: cover.value,
        //   description: data.description,
        //   tags: data.tags,
        //   author: data.author
        // })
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
