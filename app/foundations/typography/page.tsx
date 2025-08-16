import React from "react"

/**
 * TypographyReference demonstrates masthead and hierarchy rules.
 */
export default function TypographyReference(): React.ReactElement {
  return (
    <div className="container-custom">
      <div className="section-spacing">
        <h1 className="text-display mb-3">Typography</h1>
        <p className="text-steel-gray max-w-3xl">Print-inspired hierarchy with restrained, readable rhythm.</p>
      </div>

      <section className="section-spacing bg-newsprint-cream p-8">
        <div className="font-display tracking-[0.12em] text-3xl md:text-5xl mb-2">AI FINANCE JOURNAL</div>
        <div className="text-steel-gray">Masthead set in Playfair Display — caps, positive tracking.</div>
      </section>

      <section className="section-spacing">
        <h2 className="text-h2 mb-6">Hierarchy</h2>
        <div className="space-y-6">
          <div>
            <div className="text-h1">H1 — The Weekly: This Week in AI Finance</div>
            <p className="text-steel-gray">Use for primary article titles and edition headers.</p>
          </div>
          <div>
            <div className="text-h2">H2 — Section headlines (Markets, Analysis)</div>
            <p className="text-steel-gray">Keeps structure clear without overusing red.</p>
          </div>
          <div>
            <div className="text-h3">H3 — Subheads and modules</div>
            <p className="text-steel-gray">Supports scannability inside articles and lists.</p>
          </div>
        </div>
      </section>

      <section className="section-spacing">
        <h2 className="text-h2 mb-4">Usage</h2>
        <ul className="list-disc pl-6 text-steel-gray space-y-2 max-w-3xl">
          <li>Body set in GT America; keep line-height 1.6 for comfort.</li>
          <li>No drop shadows on type; avoid decorative borders.</li>
          <li>Use mono (JetBrains Mono) only for code, terminal, and figures.</li>
        </ul>
      </section>
    </div>
  )
}
