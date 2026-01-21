import { useState } from 'react'
import { panelClassName } from '../lib/panelClass'
import { textareaScrollbarClassName } from '../lib/scrollbarClass'
import { useChatStore } from '../store/chatStore'

const ChatFooter = () => {
  const [input, setInput] = useState('')
  const isGenerating = useChatStore((state) => state.isGenerating)
  const autoScroll = useChatStore((state) => state.autoScroll)
  const addMessage = useChatStore((state) => state.addMessage)
  const setAutoScroll = useChatStore((state) => state.setAutoScroll)
  const startGenerating = useChatStore((state) => state.startGenerating)
  const stopGenerating = useChatStore((state) => state.stopGenerating)
  const footerClassName = [panelClassName, 'px-6 py-5'].join(' ')
  const baseButtonClass = 'rounded-full px-4 py-2 text-sm font-semibold transition'
  const autoScrollClass = autoScroll
    ? 'bg-sky-400/20 text-sky-200 hover:bg-sky-400/30'
    : 'bg-slate-800 text-slate-400 hover:text-slate-200'
  const generateClass = isGenerating
    ? 'cursor-not-allowed bg-slate-800 text-slate-500'
    : 'bg-gradient-to-r from-sky-400 to-indigo-400 text-slate-950 hover:brightness-110'
  const stopClass = isGenerating
    ? 'bg-rose-500/80 text-white hover:bg-rose-500'
    : 'cursor-not-allowed bg-slate-800 text-slate-500'
  const textareaClass = [
    'min-h-[80px]',
    'flex-1',
    'resize-none',
    'rounded-2xl',
    'border',
    'border-slate-700/70',
    'bg-slate-950/70',
    'pl-4',
    'pr-6',
    'pt-4',
    'pb-3',
    'text-sm',
    'text-slate-100',
    'outline-none',
    'transition',
    'focus:border-sky-400/70',
    textareaScrollbarClassName,
  ].join(' ')
  const sendButtonClass = [
    'rounded-2xl',
    'border',
    'border-slate-700/70',
    'px-4',
    'py-3',
    'text-sm',
    'font-semibold',
    'text-slate-200',
    'transition',
    'hover:border-sky-400/60',
    'hover:text-white',
    'min-w-[200px]'
  ].join(' ')

  const handleSend = () => {
    const trimmed = input.trim()
    if (!trimmed) return
    addMessage('user', trimmed)
    setInput('')
    if (!isGenerating) {
      setAutoScroll(true)
    }
  }

  const handleTextareaKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== 'Enter') return
    if (event.shiftKey || event.nativeEvent.isComposing) return
    event.preventDefault()
    handleSend()
  }

  return (
    <section className={footerClassName}>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            className={`${baseButtonClass} ${autoScrollClass}`}
            onClick={() => setAutoScroll(!autoScroll)}
            type="button"
          >
            Auto-scroll {autoScroll ? 'On' : 'Off'}
          </button>
          <button
            className={`${baseButtonClass} ${generateClass}`}
            disabled={isGenerating}
            onClick={startGenerating}
            type="button"
          >
            Generate
          </button>
          <button
            className={`${baseButtonClass} ${stopClass}`}
            disabled={!isGenerating}
            onClick={stopGenerating}
            type="button"
          >
            Stop Generating
          </button>
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-end">
          <textarea
            className={textareaClass}
            placeholder="Type a prompt or observation..."
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleTextareaKeyDown}
          />
          <div className="flex flex-col justify-between gap-3">
            <button
              className={sendButtonClass}
              onClick={handleSend}
              type="button"
            >
              Send Message
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ChatFooter
