type MarkdownResponse = {
  id: string
  html: string
}

let worker: Worker | null = null

export const getMarkdownWorker = () => {
  if (worker) return worker
  worker = new Worker(new URL('../workers/markdownWorker.ts', import.meta.url), {
    type: 'module',
  })
  return worker
}

export const subscribeMarkdownWorker = (
  handler: (payload: MarkdownResponse) => void,
) => {
  const instance = getMarkdownWorker()
  const listener = (event: MessageEvent<MarkdownResponse>) => handler(event.data)
  instance.addEventListener('message', listener)
  return () => instance.removeEventListener('message', listener)
}
