import { useState, useCallback } from 'react'
import { sendPrompt } from './api/openai'
import type { ChatMessage } from './types'
import { ChatHistory } from './ChatHistory'
import { PromptInput } from './PromptInput'
import './App.css'

const STORAGE_KEY = 'ai-chat-history'

function loadHistory(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (m): m is ChatMessage =>
        m && typeof m === 'object' && 'id' in m && 'role' in m && 'content' in m && 'timestamp' in m
    )
  } catch {
    return []
  }
}

function saveHistory(messages: ChatMessage[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
  } catch {
    // ignore
  }
}

function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export default function App() {
  const [history, setHistory] = useState<ChatMessage[]>(() => loadHistory())
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const apiKey = import.meta.env.VITE_OPENAI_API_KEY as string | undefined

  const handleSubmit = useCallback(
    async (prompt: string) => {
      if (!prompt.trim()) return
      if (!apiKey?.trim()) {
        setError('Missing API key. Set VITE_OPENAI_API_KEY in .env')
        return
      }

      setError(null)
      const userMsg: ChatMessage = {
        id: generateId(),
        role: 'user',
        content: prompt.trim(),
        timestamp: Date.now(),
      }
      setHistory((prev) => {
        const next = [...prev, userMsg]
        saveHistory(next)
        return next
      })
      setLoading(true)

      try {
        const content = await sendPrompt(prompt.trim(), apiKey.trim())
        const assistantMsg: ChatMessage = {
          id: generateId(),
          role: 'assistant',
          content,
          timestamp: Date.now(),
        }
        setHistory((prev) => {
          const next = [...prev, assistantMsg]
          saveHistory(next)
          return next
        })
      } catch (e) {
        const message = e instanceof Error ? e.message : 'Request failed'
        setError(message)
      } finally {
        setLoading(false)
      }
    },
    [apiKey]
  )

  const handleClear = useCallback(() => {
    setHistory([])
    setError(null)
    saveHistory([])
  }, [])

  return (
    <div className="app">
      <header className="header">
        <h1>AI Prompt</h1>
        <p className="subtitle">Enter a prompt and get a response from the model.</p>
      </header>

      <main className="main">
        <ChatHistory messages={history} loading={loading} />
        {error && (
          <div className="error-banner" role="alert">
            {error}
          </div>
        )}
        <PromptInput onSubmit={handleSubmit} loading={loading} disabled={!apiKey?.trim()} />
        {history.length > 0 && (
          <button type="button" className="clear-btn" onClick={handleClear}>
            Clear history
          </button>
        )}
      </main>
    </div>
  )
}
