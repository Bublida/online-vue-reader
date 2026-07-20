import { set, get, del, entries } from 'idb-keyval';

interface FileMeta {
  name: string;
  type: string;
  size: number;
  lastModified: number;
}

export function useFileStorage() {
  // Сохраняем файл: разбиваем на буфер и метаданные
  const saveFile = async (fileId: string, file: File) => {
    if (!file || file.size === 0) throw new Error('Файл пуст');
    
    const buffer = await file.arrayBuffer();
    const meta: FileMeta = {
      name: file.name,
      type: file.type,
      size: file.size,
      lastModified: file.lastModified,
    };

    // Сохраняем под разными ключами для удобства
    await set(`file_data:${fileId}`, buffer);
    await set(`file_meta:${fileId}`, meta);
  };

  // Получаем файл обратно
  const getFile = async (fileId: string): Promise<File | undefined> => {
    const buffer = await get<ArrayBuffer>(`file_data:${fileId}`);
    const meta = await get<FileMeta>(`file_meta:${fileId}`);

    if (!buffer || !meta) return undefined;

    return new File([buffer], meta.name, {
      type: meta.type,
      lastModified: meta.lastModified,
    });
  };

  // Открываем файл в новой вкладке
  const openFile = async (fileId: string) => {
    const file = await getFile(fileId);
    if (!file) return alert('Файл не найден в хранилище');

    const url = URL.createObjectURL(file);
    window.open(url, '_blank');
    setTimeout(() => URL.revokeObjectURL(url), 60000); // Очистка памяти
  };

  // Получаем список всех сохраненных ID (для отображения списка файлов)
  const getAllFileIds = async () => {
    const keys: string[] = [];
    for await (const [key] of await entries()) {
      if (typeof key === 'string' && key.startsWith('file_meta:')) {
        keys.push(key.replace('file_meta:', ''));
      }
    }
    return keys;
  };

  const removeFile = async (fileId: string) => {
    await del(`file_data:${fileId}`);
    await del(`file_meta:${fileId}`);
  };

  return { saveFile, getFile, openFile, getAllFileIds, removeFile };
}