import { useState, useCallback, useRef, useEffect } from 'react'
import './PromptInput.css'

interface PromptInputProps {
  onSubmit: (prompt: string) => void
  loading: boolean
  disabled?: boolean
}

export function PromptInput({ onSubmit, loading, disabled }: PromptInputProps) {
  const [value, setValue] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    textareaRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!loading) textareaRef.current?.focus()
  }, [loading])

  const handleSubmit = useCallback(() => {
    const trimmed = value.trim()
    if (!trimmed || loading || disabled) return
    onSubmit(trimmed)
    setValue('')
    // Defer focus so it runs after the button click and re-render
    setTimeout(() => textareaRef.current?.focus(), 0)
  }, [value, onSubmit, loading, disabled])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        handleSubmit()
      }
    },
    [handleSubmit]
  )

  return (
    <div className="prompt-input">
      <textarea
        ref={textareaRef}
        className="prompt-input__field"
        placeholder="Enter your prompt..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled || loading}
        rows={3}
        aria-label="Prompt input"
      />
      <button
        type="button"
        className="prompt-input__submit"
        onClick={handleSubmit}
        disabled={!value.trim() || loading || disabled}
        aria-busy={loading}
      >
        {loading ? 'Sending…' : 'Submit'}
      </button>
    </div>
  )
}
