import { create } from 'zustand'

export type ChatRole = 'user' | 'assistant'

export type ChatMessage = {
  id: string
  role: ChatRole
  content: string
  createdAt: number
}

type ChatState = {
  messages: ChatMessage[]
  isGenerating: boolean
  autoScroll: boolean
  addMessage: (role: ChatRole, content: string) => void
  updateMessage: (id: string, content: string) => void
  setAutoScroll: (value: boolean) => void
  startGenerating: () => void
  stopGenerating: () => void
}

const wordBank = [
  'vector',
  'stream',
  'latency',
  'context',
  'token',
  'buffer',
  'reactive',
  'scheduler',
  'memo',
  'kernel',
  'branch',
  'batch',
  'cache',
  'window',
  'virtual',
  'render',
  'fiber',
  'chunk',
  'signal',
  'protocol',
  'payload',
  'diff',
  'parser',
  'observer',
  'cursor',
  'throttle',
  'debounce',
  'socket',
  'worker',
  'buffered',
  'streaming',
  'metrics',
  'frame',
  'timeline',
  'dataset',
  'priority',
  'slice',
  'pipeline',
  'lambda',
  'graph',
  'signal',
  'transient',
  'snapshot',
  'memoize',
  'dispatch',
  'throughput',
  'cluster',
  'gradient',
  'shader',
  'canvas',
  'viewport',
  'scheduler',
  'loop',
  'adapter',
]

const createMessage = (role: ChatRole, content: string): ChatMessage => ({
  id: crypto.randomUUID(),
  role,
  content,
  createdAt: Date.now(),
})

const targetWords = 10000
let intervalId: ReturnType<typeof setInterval> | null = null
let rafId: number | null = null
let pendingText = ''
let wordsGenerated = 0
let streamingId: string | null = null
let wordCursor = 0

const appendPendingText = (
  set: (updater: (state: ChatState) => ChatState | Partial<ChatState>) => void,
) => {
  if (!pendingText || !streamingId) return
  set((state) => {
    const index = state.messages.findIndex((item) => item.id === streamingId)
    if (index === -1) return state
    const next = [...state.messages]
    next[index] = {
      ...next[index],
      content: next[index].content + pendingText,
    }
    return { messages: next }
  })
  pendingText = ''
}

const makeChunk = () => {
  const wordsInChunk = 6 + Math.floor(Math.random() * 8)
  const pieces: string[] = []

  for (let i = 0; i < wordsInChunk; i += 1) {
    const word = wordBank[wordCursor % wordBank.length]
    const shouldBold = (wordsGenerated + i) % 53 === 0
    pieces.push(shouldBold ? `**${word}**` : word)
    wordCursor += 1
  }

  let chunk = `${pieces.join(' ')} `

  if (wordsGenerated > 0 && wordsGenerated % 420 === 0) {
    chunk +=
      '\n\n```ts\nexport const pulse = (tokens: number) => {\n  return tokens * 2\n}\n```\n\n'
  }

  return { chunk, words: wordsInChunk }
}

const clearTimers = () => {
  if (intervalId) {
    clearInterval(intervalId)
    intervalId = null
  }
  if (rafId) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
}

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [
    createMessage(
      'assistant',
      'Hello! Press **Generate** to start a high-speed stream. You can scroll up to pause auto-scroll.',
    ),
  ],
  isGenerating: false,
  autoScroll: true,
  addMessage: (role, content) => {
    const message = createMessage(role, content)
    set((state) => {
      if (state.isGenerating && streamingId) {
        const index = state.messages.findIndex((item) => item.id === streamingId)
        if (index !== -1) {
          const next = [...state.messages]
          next.splice(index, 0, message)
          return { messages: next }
        }
      }
      return { messages: [...state.messages, message] }
    })
  },
  updateMessage: (id, content) => {
    set((state) => {
      const index = state.messages.findIndex((item) => item.id === id)
      if (index === -1) return state
      const next = [...state.messages]
      next[index] = { ...next[index], content }
      return { messages: next }
    })
  },
  setAutoScroll: (value) => {
    set({ autoScroll: value })
    if (value) {
      appendPendingText(set)
    }
  },
  startGenerating: () => {
    if (get().isGenerating) return
    const message = createMessage('assistant', '')
    streamingId = message.id
    pendingText = ''
    wordsGenerated = 0
    set((state) => ({
      messages: [...state.messages, message],
      isGenerating: true,
    }))

    const flush = () => {
      rafId = null
      appendPendingText(set)
    }

    const scheduleFlush = () => {
      if (rafId) return
      rafId = requestAnimationFrame(flush)
    }

    intervalId = setInterval(() => {
      if (wordsGenerated >= targetWords) {
        clearTimers()
        if (pendingText) flush()
        set({ isGenerating: false })
        return
      }
      const { chunk, words } = makeChunk()
      pendingText += chunk
      wordsGenerated += words
      scheduleFlush()
    }, 15)
  },
  stopGenerating: () => {
    clearTimers()
    appendPendingText(set)
    streamingId = null
    set({ isGenerating: false })
  },
}))
