import type { IConfirm } from "@/types";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useConfirmStore = defineStore("confirm", () => {
  const isOpen = ref(false);
  const data = ref<IConfirm | undefined>();

  let resolvePromise: ((value: boolean) => void) | null = null;

  const open = (options: IConfirm): Promise<boolean> => {
    if (resolvePromise) {
      resolvePromise(false);
      resolvePromise = null;
    }

    data.value = options;
    isOpen.value = true;

    return new Promise<boolean>((resolve) => {
      resolvePromise = resolve;
    });
  };

  const close = (result: boolean) => {
    isOpen.value = false;

    if (resolvePromise) {
      resolvePromise(result);
      resolvePromise = null;
    }
  };

  return {
    isOpen,
    data,
    open,
    close,
  };
});

export const confirm = (
  options: Partial<IConfirm> = {}
): Promise<boolean> => {
  const store = useConfirmStore();

  return store.open({
    ...options,
    actions: {
      ok: "Подтвердить",
      cancel: "Отмена",
      ...options.actions,
    },
  });
};