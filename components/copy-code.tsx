"use client"

import React, { useState } from "react"

/**
 * CopyCode renders a code block with a copy-to-clipboard button.
 * Params: code (string), language (optional), className (optional)
 * Returns: JSX element for interactive copyable code.
 */
export function CopyCode({ code, language, className }: { code: string; language?: string; className?: string }): React.ReactElement {
  const [copied, setCopied] = useState(false)

  async function onCopy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch (e) {
      // Keep UI quiet; devs can check console if needed
      console.error("Copy failed", e)
    }
  }

  return (
    <div className={`relative rounded border border-shadow-gray bg-paper-white ${className ?? ""}`}>
      <button
        type="button"
        aria-label="Copy code"
        onClick={onCopy}
        className="absolute right-2 top-2 rounded bg-data-gray px-2 py-1 text-xs font-mono text-steel-gray hover:bg-shadow-gray"
      >
        {copied ? (
          <span className="inline-flex items-center gap-1">✓ Copied</span>
        ) : (
          <span className="inline-flex items-center gap-1">Copy</span>
        )}
      </button>
      <pre className="m-0 overflow-auto p-4 text-sm leading-relaxed">
        <code className={`font-mono ${language ? `language-${language}` : ""}`}>{code}</code>
      </pre>
    </div>
  )
}
