export interface IBook {
  id: number,
  title: string,
  file: File | string,
  cover?: string,
  description?: string,
  tags?: string[],
  author?: string
}

export interface IConfirm {
  title?: string,
  text?: string,
  actions: { ok?: string, cancel?: string }
}
