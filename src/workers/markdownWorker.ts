/// <reference lib="webworker" />

type MarkdownRequest = {
  id: string
  text: string
}

type MarkdownResponse = {
  id: string
  html: string
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const renderInline = (value: string) => {
  const escaped = escapeHtml(value)
  return escaped
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br />')
}

const renderMarkdown = (text: string) => {
  const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g
  let cursor = 0
  let match: RegExpExecArray | null
  const parts: string[] = []

  while ((match = codeBlockRegex.exec(text))) {
    const [block, language, code] = match
    const start = match.index
    const before = text.slice(cursor, start)
    if (before) {
      parts.push(renderInline(before))
    }
    const langClass = language ? ` class="lang-${escapeHtml(language)}"` : ''
    parts.push(`<pre><code${langClass}>${escapeHtml(code)}</code></pre>`)
    cursor = start + block.length
  }

  const tail = text.slice(cursor)
  if (tail) {
    parts.push(renderInline(tail))
  }

  return parts.join('')
}

const ctx = self as DedicatedWorkerGlobalScope

ctx.onmessage = (event: MessageEvent<MarkdownRequest>) => {
  const { id, text } = event.data
  const html = renderMarkdown(text)
  const payload: MarkdownResponse = { id, html }
  ctx.postMessage(payload)
}
