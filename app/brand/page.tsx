import React from "react"
import Link from "next/link"

/**
 * BrandPage shows the AI Finance Journal wordmark, monogram, and usage guidance
 * with download links for placeholder assets.
 */
export default function BrandPage(): React.ReactElement {
  return (
    <div className="container-custom">
      <header className="section-spacing">
        <h1 className="text-display mb-3">Brand</h1>
        <p className="text-steel-gray max-w-3xl">Official identity for website and app parity.</p>
      </header>

      <section className="section-spacing">
        <h2 className="text-h2 mb-6">Wordmark</h2>
        <div className="editorial-card mb-4">
          <div className="p-8 bg-paper-white border border-shadow-gray">
            <div className="font-display tracking-widest text-3xl md:text-5xl text-ink-black">AI FINANCE JOURNAL</div>
          </div>
          <div className="p-6 text-sm text-steel-gray">
            Use single-color only. Preferred colors: <code>ink-black</code> on light, <code>paper-white</code> on dark.
          </div>
        </div>
        <div className="flex gap-4">
          <Link href="/brand/aifj-wordmark.svg" className="text-authority-navy underline">Download SVG</Link>
        </div>
      </section>

      <section className="section-spacing">
        <h2 className="text-h2 mb-6">Monogram</h2>
        <div className="editorial-card mb-4">
          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="w-28 h-28 bg-terminal-black text-paper-white flex items-center justify-center font-body text-2xl font-bold">AIFJ</div>
            <div className="w-28 h-28 bg-authority-navy text-paper-white flex items-center justify-center font-body text-2xl font-bold">AIFJ</div>
          </div>
          <div className="p-6 text-sm text-steel-gray">
            Mobile nav, favicon, and app icon usage. Keep generous clear space; avoid decorative outlines.
          </div>
        </div>
        <div className="flex gap-4">
          <Link href="/brand/aifj-monogram.svg" className="text-authority-navy underline">Download SVG</Link>
        </div>
      </section>

      <section className="section-spacing">
        <h2 className="text-h2 mb-4">Usage Rules</h2>
        <ul className="list-disc pl-6 text-steel-gray space-y-2 max-w-3xl">
          <li>No red accents in the identity; reserve red for CTAs/alerts.</li>
          <li>Use wordmark on desktop; monogram on small screens and icons.</li>
          <li>Maintain contrast WCAG AA+; avoid drop shadows on logotypes.</li>
        </ul>
      </section>
    </div>
  )
}
