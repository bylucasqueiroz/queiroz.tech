"use client"

import { useState, useEffect, useRef, useMemo, useCallback } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export interface SearchPost {
  title: string
  description: string
  url: string
  category: string
  date: string
}

interface GlobalSearchProps {
  lang: string
  posts: SearchPost[]
  labels: {
    label: string
    placeholder: string
    empty: string
    noResults: string
    resultOne: string
    resultMany: string
    navigate: string
    open: string
    close: string
  }
}

export default function GlobalSearch({ lang, posts, labels }: GlobalSearchProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const router = useRouter()

  const results = useMemo(() => {
    const q = query.toLowerCase().trim()
    if (!q) return []
    return posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    )
  }, [posts, query])

  const close = useCallback(() => {
    setOpen(false)
    setQuery("")
    setActiveIndex(0)
    // Focus goes back to the button that opened the dialog.
    triggerRef.current?.focus()
  }, [])

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        setOpen((prev) => !prev)
      }
      if (e.key === "Escape" && open) close()
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [close, open])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  function go(url: string) {
    router.push(url)
    close()
  }

  function onKeyDownInput(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActiveIndex((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActiveIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === "Enter" && results[activeIndex]) {
      go(results[activeIndex].url)
    } else if (e.key === "Tab") {
      // The input is the only focusable control that matters here: keep focus inside the dialog.
      e.preventDefault()
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={labels.label}
        aria-haspopup="dialog"
        className="flex h-11 min-w-11 items-center justify-center gap-2 text-fg transition-colors hover:text-muted"
      >
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <kbd className="hidden font-mono text-[13px] text-muted sm:inline">⌘K</kbd>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[15vh]" onClick={close}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm dark:bg-black/60" />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={labels.label}
            className="relative w-full max-w-lg overflow-hidden rounded-xl border border-line bg-bg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <svg aria-hidden="true" className="size-4 shrink-0 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
              <input
                ref={inputRef}
                type="search"
                name="q"
                autoComplete="off"
                spellCheck={false}
                role="combobox"
                aria-expanded={results.length > 0}
                aria-controls="search-results"
                aria-activedescendant={results[activeIndex] ? `search-result-${activeIndex}` : undefined}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setActiveIndex(0)
                }}
                onKeyDown={onKeyDownInput}
                placeholder={labels.placeholder}
                aria-label={labels.label}
                className="flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-muted"
              />
            </div>

            <div className="max-h-80 overflow-y-auto overscroll-contain">
              <p aria-live="polite" className="sr-only">
                {query.trim() === "" ? "" : results.length === 0 ? `${labels.noResults} “${query}”` : results.length === 1 ? labels.resultOne : labels.resultMany.replace("{n}", String(results.length))}
              </p>
              {query.trim() === "" ? (
                <p className="px-4 py-8 text-center text-xs text-muted">{labels.empty}</p>
              ) : results.length === 0 ? (
                <p className="px-4 py-8 text-center text-xs text-muted">
                  {labels.noResults} <span className="text-fg">&ldquo;{query}&rdquo;</span>
                </p>
              ) : (
                <ul id="search-results" role="listbox" aria-label={labels.label}>
                  {results.map((post, i) => (
                    <li key={post.url} id={`search-result-${i}`} role="option" aria-selected={i === activeIndex}>
                      <Link
                        href={post.url}
                        className={`flex w-full flex-col items-start gap-0.5 px-4 py-3 text-left transition-colors ${
                          i === activeIndex ? "bg-surface" : ""
                        }`}
                        tabIndex={-1}
                        onMouseEnter={() => setActiveIndex(i)}
                        onClick={close}
                      >
                        <span className={`font-reading text-base leading-snug ${i === activeIndex ? "text-muted" : "text-fg"}`}>
                          {highlight(post.title, query)}
                        </span>
                        <span className="line-clamp-1 text-xs text-muted">{highlight(post.description, query)}</span>
                        <span className="mt-0.5 text-xs text-muted">
                          {post.category} ·{" "}
                          {new Date(post.date).toLocaleDateString(lang === "pt" ? "pt-BR" : "en-US", {
                            timeZone: "UTC",
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {results.length > 0 && (
              <div className="flex items-center gap-3 border-t border-line px-4 py-2 text-[11px] text-muted">
                <span><kbd className="font-mono">↑↓</kbd> {labels.navigate}</span>
                <span><kbd className="font-mono">↵</kbd> {labels.open}</span>
                <span><kbd className="font-mono">esc</kbd> {labels.close}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

function highlight(text: string, query: string) {
  if (!query.trim()) return text
  const parts = text.split(new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"))
  return parts.map((part, i) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <mark key={i} className="rounded-sm bg-accent/20 px-0.5 text-accent">
        {part}
      </mark>
    ) : (
      part
    )
  )
}
