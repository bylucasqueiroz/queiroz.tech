"use client"

import { useState } from "react"

interface ShareLinksProps {
  url: string
  title: string
  labels: { share: string; copyLink: string; copied: string }
  /** "column" stacks the links (post margin); "row" puts them side by side. */
  layout?: "row" | "column"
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
        <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" className="action-link">
          LinkedIn
        </a>
      </li>
      <li>
        <a href={`https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`} target="_blank" rel="noopener noreferrer" className="action-link">
          X
        </a>
      </li>
      <li>
        <button type="button" onClick={copy} className="action-link">
          {copied ? labels.copied : labels.copyLink}
        </button>
        <span aria-live="polite" className="sr-only">{copied ? labels.copied : ""}</span>
      </li>
    </ul>
  )
}
