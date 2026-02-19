import { useRef, useEffect } from 'react'
import type { ChatMessage } from './types'
import './ChatHistory.css'

interface ChatHistoryProps {
  messages: ChatMessage[]
  loading: boolean
}

export function ChatHistory({ messages, loading }: ChatHistoryProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages.length, loading])

  if (messages.length === 0 && !loading) {
    return (
      <div className="chat-history chat-history--empty">
        <p>No messages yet. Enter a prompt below to start.</p>
      </div>
    )
  }

  return (
    <div ref={scrollRef} className="chat-history">
      <ul className="chat-list" aria-label="Chat history">
        {messages.map((msg) => (
          <li key={msg.id} className={`chat-item chat-item--${msg.role}`}>
            <span className="chat-item__role">{msg.role === 'user' ? 'You' : 'Assistant'}</span>
            <div className="chat-item__content">{msg.content}</div>
          </li>
        ))}
      </ul>
      {loading && (
        <div className="chat-item chat-item--assistant chat-item--loading" aria-busy="true">
          <span className="chat-item__role">Assistant</span>
          <div className="chat-item__content">
            <span className="typing-dots">
              <span>.</span><span>.</span><span>.</span>
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
