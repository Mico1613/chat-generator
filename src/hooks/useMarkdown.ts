import { useEffect, useRef, useState } from 'react'
import { getMarkdownWorker, subscribeMarkdownWorker } from '../lib/markdown'

type MarkdownState = {
  html: string
  isReady: boolean
}

export const useMarkdown = (id: string, text: string, enabled: boolean) => {
  const [markdownState, setMarkdownState] = useState<MarkdownState>({
    html: '',
    isReady: false,
  })
  const requestIdRef = useRef(0)
  const debounceRef = useRef<number | null>(null)

  useEffect(() => {
    if (!enabled) {
      setMarkdownState({ html: '', isReady: false })
      return
    }

    requestIdRef.current += 1
    const requestId = requestIdRef.current

    if (debounceRef.current) {
      window.clearTimeout(debounceRef.current)
    }

    debounceRef.current = window.setTimeout(() => {
      const worker = getMarkdownWorker()
      worker.postMessage({ id: `${id}:${requestId}`, text })
    }, 120)

    return () => {
      if (debounceRef.current) {
        window.clearTimeout(debounceRef.current)
      }
    }
  }, [enabled, id, text])

  useEffect(() => {
    if (!enabled) return

    return subscribeMarkdownWorker((payload) => {
      if (!payload.id.startsWith(id)) return
      const [, requestId] = payload.id.split(':')
      if (Number(requestId) !== requestIdRef.current) return
      setMarkdownState({ html: payload.html, isReady: true })
    })
  }, [enabled, id])

  return markdownState
}
