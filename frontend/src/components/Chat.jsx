import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Send, User } from 'lucide-react'
import ChatButton from './ChatButton'
import '../Chat.css'

const API_URL = '/chat'
const CHAT_TIMEOUT_MS = 30000
const BOT_AVATAR_SRC = '/images/AaronIntelligence_AVATAR.png'
const RATE_LIMIT_MESSAGE = 'The assistant has reached its request limit. Wait a minute, then try again.'
const NETWORK_ERROR_MESSAGE = "I couldn't reach the assistant. Check your connection and try again."
const TIMEOUT_ERROR_MESSAGE = 'The assistant took too long to respond. Please try again.'
const GENERIC_ERROR_MESSAGE = 'The assistant is unavailable right now. Please try again in a moment.'
const SUGGESTED_QUESTIONS = [
  "Walk me through Aaron's AI & RAG architecture.",
  'What ML and full-stack projects has Aaron built?',
  'Is Aaron available for AI/SWE internships?',
]

const isRateLimitDetail = (value) => {
  const message = String(value || '').toLowerCase()
  return (
    message.includes('429') ||
    message.includes('rate limit') ||
    message.includes('rate_limit') ||
    message.includes('quota') ||
    message.includes('resource_exhausted') ||
    message.includes('too many requests')
  )
}

const markdownComponents = {
  a: (props) => (
    <a {...props} target="_blank" rel="noopener noreferrer" />
  ),
}

function Chat({ isOpen = true, onClose }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Ask me about Aaron's AI projects, tech stack, leadership, or internship availability.",
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const messagesContainerRef = useRef(null)
  const inputRef = useRef(null)
  const abortControllerRef = useRef(null)

  const scrollToBottom = () => {
    const container = messagesContainerRef.current
    if (!container) return
    container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' })
  }

  useEffect(() => {
    if (!isOpen) return undefined
    inputRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort()
    }
  }, [])

  useLayoutEffect(() => {
    if (!isOpen) return
    const container = messagesContainerRef.current
    if (!container) return

    if (messages.length === 1) {
      container.scrollTop = 0
      return
    }

    scrollToBottom()
  }, [isOpen, messages])

  const sendMessage = async (rawText) => {
    const trimmedInput = rawText.trim()
    if (!trimmedInput || isLoading) return

    setError(null)
    setMessages((prev) => [...prev, { role: 'user', content: trimmedInput }])
    setInput('')
    setIsLoading(true)

    abortControllerRef.current?.abort()
    const controller = new AbortController()
    abortControllerRef.current = controller
    const timeoutId = window.setTimeout(() => controller.abort(), CHAT_TIMEOUT_MS)

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: trimmedInput }),
        signal: controller.signal,
      })

      if (!response.ok) {
        let detail = ''
        try {
          const errorData = await response.json()
          detail = errorData.detail || ''
        } catch {
          detail = ''
        }

        const err = new Error(detail || `HTTP error! status: ${response.status}`)
        err.status = response.status
        err.detail = detail
        throw err
      }

      const data = await response.json()
      const answer =
        typeof data?.answer === 'string' && data.answer.trim()
          ? data.answer
          : 'I received an empty response. Please try asking again.'

      setMessages((prev) => [...prev, { role: 'assistant', content: answer }])
    } catch (err) {
      if (err.name === 'AbortError') {
        setError(TIMEOUT_ERROR_MESSAGE)
      } else {
        const isRateLimited = err.status === 429 || isRateLimitDetail(err.detail || err.message)
        const isNetworkError = err instanceof TypeError && !err.status
        const message = isRateLimited
          ? RATE_LIMIT_MESSAGE
          : isNetworkError
            ? NETWORK_ERROR_MESSAGE
            : GENERIC_ERROR_MESSAGE
        setError(message)
      }
    } finally {
      window.clearTimeout(timeoutId)
      setIsLoading(false)
      inputRef.current?.focus()
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    sendMessage(input)
  }

  if (!isOpen) return null

  return (
    <div
      id="aaron-intelligence-chat"
      role="dialog"
      aria-label="Aaron Intelligence chat"
      className="chat-shell fixed z-50 flex flex-col overflow-hidden rounded-lg border border-[var(--ctp-accent)] bg-[var(--ctp-base)] text-[var(--ctp-text)] shadow-2xl shadow-black/50"
    >
      <div className="bg-[var(--ctp-base)]">
        <ChatButton onClick={onClose} isOpen embedded />
      </div>

      <div
        ref={messagesContainerRef}
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        className="flex-1 overflow-y-auto px-4 py-3"
      >
        <div className={`flex flex-col gap-3 ${messages.length === 1 && !isLoading ? 'chat-empty-state' : ''}`}>
          {messages.map((msg, idx) => {
            const isIntroMessage = idx === 0 && msg.role === 'assistant'

            if (isIntroMessage) {
              return (
                <div key={idx} className="chat-intro-message">
                  <img
                    src={BOT_AVATAR_SRC}
                    alt=""
                    width={48}
                    height={48}
                    decoding="async"
                    className="chat-intro-message__icon"
                  />
                  <h2 className="chat-intro-message__title">Ask Aaron Intelligence</h2>
                  <p className="chat-intro-message__description">{msg.content}</p>
                </div>
              )
            }

            return (
              <div
                key={idx}
                className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'assistant' && (
                  <div className="size-8 flex-shrink-0 overflow-hidden rounded-full border border-[var(--ctp-surface0)] bg-[var(--ctp-mantle)] shadow-lg">
                    <img
                      src={BOT_AVATAR_SRC}
                      alt=""
                      width={32}
                      height={32}
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <div
                  className={`min-w-0 max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed break-words [overflow-wrap:anywhere] ${
                    msg.role === 'user'
                      ? 'rounded-tr-sm border border-[var(--ctp-accent)] bg-[var(--ctp-surface0)] text-[var(--ctp-text)]'
                      : 'rounded-tl-sm border border-[var(--ctp-surface0)] bg-[var(--ctp-mantle)] text-[var(--ctp-text)]'
                  }`}
                >
                  {msg.role === 'assistant' ? (
                    <div className="chat-markdown max-w-none break-words [overflow-wrap:anywhere]">
                      <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap break-words [overflow-wrap:anywhere]">{msg.content}</p>
                  )}
                </div>

                {msg.role === 'user' && (
                  <div
                    className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-[var(--ctp-surface2)] bg-[var(--ctp-surface1)]"
                    aria-hidden="true"
                  >
                    <User className="h-3.5 w-3.5 text-[var(--ctp-text)]" />
                  </div>
                )}
              </div>
            )
          })}

          {messages.length === 1 && !isLoading && (
            <section className="chat-suggestions" aria-labelledby="chat-suggestions-label">
              <p id="chat-suggestions-label" className="chat-suggestions__label">
                Try asking:
              </p>
              <div className="chat-suggestions__list">
                {SUGGESTED_QUESTIONS.map((question) => (
                  <button
                    key={question}
                    type="button"
                    className="chat-suggestion"
                    onClick={() => sendMessage(question)}
                    disabled={isLoading}
                  >
                    {question}
                  </button>
                ))}
              </div>
            </section>
          )}

          {isLoading && (
            <div className="flex justify-start gap-2.5">
              <div className="size-8 flex-shrink-0 overflow-hidden rounded-full border border-[var(--ctp-surface0)] bg-[var(--ctp-mantle)] shadow-lg">
                <img
                  src={BOT_AVATAR_SRC}
                  alt=""
                  width={32}
                  height={32}
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="rounded-2xl rounded-bl-sm border border-[var(--ctp-accent)] bg-[var(--ctp-mantle)] px-4 py-3">
                <span className="sr-only" role="status">
                  Aaron Intelligence is searching the portfolio knowledge base.
                </span>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--ctp-overlay2)] [animation-delay:-0.3s] motion-reduce:animate-none" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--ctp-overlay2)] [animation-delay:-0.15s] motion-reduce:animate-none" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--ctp-overlay2)] motion-reduce:animate-none" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-[var(--ctp-surface0)] bg-[var(--ctp-mantle)] px-4 py-3">
        {error && (
          <div role="alert" className="mb-2 rounded-lg border border-[var(--ctp-red)] bg-[var(--ctp-base)] px-3 py-2 text-xs text-[var(--ctp-red)]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="relative flex items-center gap-2">
          <label htmlFor="aaron-intelligence-message" className="sr-only">
            Ask a question about Aaron
          </label>
          <input
            id="aaron-intelligence-message"
            ref={inputRef}
            type="text"
            maxLength={1000}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask something..."
            disabled={isLoading}
            className="flex-1 rounded-xl border border-[var(--ctp-surface1)] bg-[var(--ctp-base)] px-3 py-2.5 pr-12 text-base text-[var(--ctp-text)] placeholder:text-[var(--ctp-subtext1)] caret-[var(--ctp-accent)] transition-all focus:border-[var(--ctp-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--ctp-accent)] disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
          />
          <button
            type="submit"
            aria-label="Send question"
            disabled={isLoading || !input.trim()}
            className={`absolute top-1/2 right-1.5 -translate-y-1/2 rounded-lg border border-[var(--ctp-accent)] p-2 transition-colors disabled:shadow-none ${
              input.trim()
                ? 'bg-[var(--ctp-base)] text-[var(--ctp-accent)] shadow-lg'
                : 'bg-[var(--ctp-mantle)] text-[var(--ctp-overlay0)]'
            }`}
          >
            <Send className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>

        <p className="mt-2 text-center text-xs text-[var(--ctp-subtext1)]">
          Grounded in Aaron&apos;s knowledge base · Press Esc to close
        </p>
      </div>
    </div>
  )
}

export default Chat
