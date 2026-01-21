import { useMemo } from 'react'
import type { RowComponentProps } from 'react-window'
import { useMarkdown } from '../hooks/useMarkdown'
import type { ChatMessage } from '../store/chatStore'

type MessageRowProps = RowComponentProps<{
  messages: ChatMessage[]
  isGenerating: boolean
}>

const hasMarkdownSyntax = (value: string) => /```|\*\*/.test(value)

const MessageRow = ({
  index,
  style,
  ariaAttributes,
  messages,
  isGenerating,
}: MessageRowProps) => {
  const message = messages[index]
  if (!message) return null
  const isStreaming = isGenerating && index === messages.length - 1
  const enableMarkdown = useMemo(
    () => message.role === 'assistant' && hasMarkdownSyntax(message.content),
    [message.content, message.role],
  )
  const { html, isReady } = useMarkdown(message.id, message.content, enableMarkdown)
  const plainTextClassName = [
    'whitespace-pre-wrap',
    'text-sm',
    'leading-relaxed',
    'text-slate-100',
    'break-words',
    '[overflow-wrap:anywhere]',
  ].join(' ')
  const markdownClassName = [
    'text-sm',
    'leading-relaxed',
    'text-slate-100',
    'break-words',
    '[overflow-wrap:anywhere]',
    '[&_strong]:font-semibold',
    '[&_strong]:text-white',
    '[&_pre]:my-3',
    '[&_pre]:overflow-x-auto',
    '[&_pre]:rounded-2xl',
    '[&_pre]:border',
    '[&_pre]:border-sky-400/20',
    '[&_pre]:bg-slate-950/80',
    '[&_pre]:px-4',
    '[&_pre]:py-3',
    '[&_pre]:text-[0.9rem]',
    '[&_pre]:leading-6',
    "[&_pre]:font-['IBM_Plex_Mono']",
    "[&_code]:font-['IBM_Plex_Mono']",
  ].join(' ')

  return (
    <div style={style} className="w-full" data-react-window-index={index} {...ariaAttributes}>
      <div className="px-4 py-3">
        <div
          className={`rounded-2xl border px-4 py-3 shadow-lg ${
            message.role === 'assistant'
              ? 'border-sky-500/30 bg-slate-950/70'
              : 'border-amber-400/40 bg-slate-900/70'
          }`}
        >
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-400">
            <span>{message.role === 'assistant' ? 'Assistant' : 'You'}</span>
            {isStreaming ? (
              <span className="flex items-center gap-2 text-sky-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-sky-300" />
                Streaming
              </span>
            ) : null}
          </div>
          <div className="mt-3">
            {enableMarkdown && isReady ? (
              <div className={markdownClassName} dangerouslySetInnerHTML={{ __html: html }} />
            ) : (
              <div className={plainTextClassName}>{message.content}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MessageRow
