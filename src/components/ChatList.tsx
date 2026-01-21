import {
  useCallback,
  useRef,
  type UIEvent, useEffect,
} from 'react'
import {
  List,
  useDynamicRowHeight,
  useListRef,
} from 'react-window'
import { scrollbarClassName } from '../lib/scrollbarClass'
import { useChatStore } from '../store/chatStore'
import MessageRow from './MessageRow'

const ESTIMATED_ROW_HEIGHT = 160
const FALLBACK_LIST_HEIGHT = 480
const SCROLL_BOTTOM_THRESHOLD = 80

const ChatList = () => {
  const messages = useChatStore((state) => state.messages)
  const autoScroll = useChatStore((state) => state.autoScroll)
  const setAutoScroll = useChatStore((state) => state.setAutoScroll)
  const isGenerating = useChatStore((state) => state.isGenerating)
  const listRef = useListRef(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const lastAutoScrollAtRef = useRef(0)
  const lastUserScrollAtRef = useRef(0)
  const dynamicRowHeight = useDynamicRowHeight({
    defaultRowHeight: ESTIMATED_ROW_HEIGHT,
  })

  const handleScroll = useCallback(
    (event: UIEvent<HTMLDivElement>) => {
      if (!event.isTrusted) return
      lastUserScrollAtRef.current = performance.now()
      const target = event.currentTarget
      const distance =
        target.scrollHeight - (target.scrollTop + target.clientHeight)
      if (distance <= SCROLL_BOTTOM_THRESHOLD && !autoScroll) {
        setAutoScroll(true)
      } else if (distance > SCROLL_BOTTOM_THRESHOLD && autoScroll) {
        setAutoScroll(false)
      }
    },
    [autoScroll, setAutoScroll],
  )

  const lastMessageContent = messages[messages.length - 1]?.content ?? ''

  useEffect(() => {
    if (!autoScroll || messages.length === 0) return
    const now = performance.now()
    if (now - lastUserScrollAtRef.current < 200) return
    lastAutoScrollAtRef.current = now
    const frame = requestAnimationFrame(() => {
      listRef.current?.scrollToRow({
        index: messages.length - 1,
        align: 'end',
        behavior: 'instant',
      })
    })
    return () => cancelAnimationFrame(frame)
  }, [autoScroll, lastMessageContent, messages.length])

  return (
    <div ref={containerRef} className="h-full w-full">
      <List
        listRef={listRef}
        rowCount={messages.length}
        rowHeight={dynamicRowHeight}
        rowComponent={MessageRow}
        rowProps={{
          messages,
          isGenerating,
        }}
        onScroll={handleScroll}
        className={scrollbarClassName}
        style={{ height: FALLBACK_LIST_HEIGHT, width: '100%' }}
        overscanCount={6}
      />
    </div>
  )
}

export default ChatList
