import { useMemo } from 'react'
import { panelClassName } from '../lib/panelClass'
import { useChatStore } from '../store/chatStore'

const ChatHeader = () => {
  const messages = useChatStore((state) => state.messages)
  const isGenerating = useChatStore((state) => state.isGenerating)
  const headerClassName = [panelClassName, 'px-6 py-5'].join(' ')

  const stats = useMemo(() => {
    const last = messages[messages.length - 1]
    return {
      total: messages.length,
      lastSize: last ? last.content.length : 0,
    }
  }, [messages])

  return (
    <header className={headerClassName}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-white">Chat</h1>
        </div>
        <div className="flex flex-col items-end gap-2 text-xs text-slate-400">
          <span>{stats.total} messages</span>
          <span>Last message: {stats.lastSize.toLocaleString()} chars</span>
          <span className="text-sky-300">
            {isGenerating ? 'Streaming at 15ms' : 'Idle'}
          </span>
        </div>
      </div>
    </header>
  )
}

export default ChatHeader
