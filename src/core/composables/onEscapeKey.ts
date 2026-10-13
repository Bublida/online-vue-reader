import { useMagicKeys } from '@vueuse/core'
import { watch } from 'vue'

const onEscapeKey = (func: (() => void)) => {
  const { escape } = useMagicKeys()
  watch(escape, (v) => {
    if (v) {
      func();
    }
  })
}

export default onEscapeKey;
