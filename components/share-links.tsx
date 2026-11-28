"use client"

import { useState } from "react"

interface ShareLinksProps {
  url: string
  title: string
  labels: { share: string; copyLink: string; copied: string }
  /** "column" stacks the links (post margin); "row" puts them side by side. */
  layout?: "row" | "column"
}

const linkClass = "inline-flex min-h-11 items-center gap-1.5 text-fg underline underline-offset-[5px] transition-colors hover:text-muted"

function Arrow() {
  return (
    <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

export default function ShareLinks({ url, title, labels, layout = "row" }: ShareLinksProps) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard can be unavailable (permissions, insecure context); the URL is still in the address bar.
    }
  }

  return (
    <ul className={layout === "column" ? "flex flex-col items-start" : "flex flex-wrap items-center gap-x-5"} aria-label={labels.share}>
      <li>
        <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" className={linkClass}>
          LinkedIn <Arrow />
        </a>
      </li>
      <li>
        <a href={`https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`} target="_blank" rel="noopener noreferrer" className={linkClass}>
          X <Arrow />
        </a>
      </li>
      <li>
        <button type="button" onClick={copy} className={linkClass}>
          {copied ? labels.copied : labels.copyLink}
        </button>
        <span aria-live="polite" className="sr-only">{copied ? labels.copied : ""}</span>
      </li>
    </ul>
  )
}
