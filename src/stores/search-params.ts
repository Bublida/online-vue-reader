import type { IBook } from '@/types'
import { useUrlSearchParams } from '@vueuse/core'
import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'

export const useSearchStore = defineStore('search', () => {
  const router = useRouter()
  const tags = ref<IBook['tags'] | undefined>()
  const query = ref('')

  const url = useUrlSearchParams('history');

  watch(tags, () => {
    search()
  })

  const search = () => {
    router.push({
      query: {
        q: query.value,
        t: tags.value,
      },
    })
  }

  const clear = (cursor: 'query' | 'tags', tag?: string) => {
    switch (cursor) {
      case 'query':
        {
          query.value = ''
        }
        break
      case 'tags':
        {
          if (tag && Array.isArray(tags) && tags.value && tags.value.length > 0) {
            tags.value = tags.value?.filter((t) => t !== tag)
          } else {
            tags.value = undefined
          }
        }
        break
      default:
        {
          query.value = ''
          tags.value = undefined
        }
        break
    }
  }

  const addTag = (tag: string) => {
    if (checkUnique(tag) && existed()) {
      tags.value = [...(tags.value as string[]), tag]
    }
  }

  const removeTag = (tag: string) => {
    if (existed()) {
      tags.value = tags.value?.filter((t) => t !== tag)
    }
    return false;
  }

  const checkUnique = (tag: string) => {
    if (existed()) {
      return !tags.value?.includes(tag)
    }
    return false;
  }

  const existed = () => {
    if (!tags.value) {
      tags.value = []
    }
    return true
  }

  return { query, tags, clear, search, addTag, removeTag }
})
