export interface IBook {
   title: string,
   file: File | string,
   cover?: string,
   description?: string,
   tags?: string[],
   author?: string
}