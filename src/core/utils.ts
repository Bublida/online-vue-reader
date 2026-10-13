export function download(url: string, name?: string) {
  try{
    const link = document.createElement('a')
    link.href = url
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(link.href)
  } catch (err) {
    console.error(err)
  }
}

function ext(name: string) {
  return name.split('.')[-1];
}
