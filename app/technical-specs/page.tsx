import { SignalWave } from "@/components/signal-wave"

export default function TechnicalSpecsPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-16">
        <h1 className="font-display font-bold text-5xl text-ink-black mb-4">Technical Specifications</h1>
        <SignalWave className="w-64 mb-6" />
        <p className="text-xl text-steel-gray max-w-3xl">
          Complete technical requirements for file formats, print production, digital implementation, and quality
          control standards.
        </p>
      </div>

      {/* File Formats & Organization */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">File Formats & Organization</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
            <h3 className="font-headline text-xl font-semibold mb-4">Logo Files</h3>
            <div className="font-mono text-sm text-steel-gray space-y-3">
              <div>
                <strong>Vector (Print):</strong>
                <br />
                .AI, .EPS, .PDF
                <br />
                CMYK color space
              </div>
              <div>
                <strong>Web (High-res):</strong>
                <br />
                .SVG, .PNG @2x
                <br />
                RGB color space
              </div>
              <div>
                <strong>Social Media:</strong>
                <br />
                .PNG, .JPG
                <br />
                sRGB color profile
              </div>
              <div>
                <strong>Email:</strong>
                <br />
                .PNG @72dpi
                <br />
                Maximum 200KB
              </div>
            </div>
          </div>

          <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
            <h3 className="font-headline text-xl font-semibold mb-4">Typography Files</h3>
            <div className="font-mono text-sm text-steel-gray space-y-3">
              <div>
                <strong>Web Fonts:</strong>
                <br />
                .WOFF2, .WOFF
                <br />
                Font-display: swap
              </div>
              <div>
                <strong>Desktop:</strong>
                <br />
                .OTF, .TTF
                <br />
                OpenType features
              </div>
              <div>
                <strong>Fallbacks:</strong>
                <br />
                System fonts defined
                <br />
                Progressive enhancement
              </div>
              <div>
                <strong>Licensing:</strong>
                <br />
                Commercial use cleared
                <br />
                Team sharing approved
              </div>
            </div>
          </div>

          <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
            <h3 className="font-headline text-xl font-semibold mb-4">Asset Naming</h3>
            <div className="font-mono text-sm text-steel-gray space-y-3">
              <div>
                <strong>Logos:</strong>
                <br />
                aifw-logo-[variant]-[color]
                <br />
                aifw-monogram-[size]
              </div>
              <div>
                <strong>Templates:</strong>
                <br />
                aifw-[platform]-template
                <br />
                aifw-newsletter-[date]
              </div>
              <div>
                <strong>Charts:</strong>
                <br />
                aifw-viz-[topic]-[date]
                <br />
                aifw-chart-[metric]
              </div>
              <div>
                <strong>Social:</strong>
                <br />
                aifw-social-[platform]-[size]
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Print Production Specifications */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">
          Print Production Specifications
        </h2>

        <div className="bg-data-white border border-grid-gray p-8 shadow-sm mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-headline text-xl font-semibold mb-4">Business Materials</h3>
              <div className="font-mono text-sm text-steel-gray space-y-4">
                <div>
                  <strong>Business Cards:</strong>
                  <br />
                  85mm × 55mm (3.35" × 2.17")
                  <br />
                  350gsm silk/matte finish
                  <br />
                  4-color process + spot varnish
                </div>
                <div>
                  <strong>Letterhead:</strong>
                  <br />
                  A4 (210mm × 297mm)
                  <br />
                  120gsm uncoated paper
                  <br />
                  Newsprint cream background
                </div>
                <div>
                  <strong>Envelopes:</strong>
                  <br />
                  DL (110mm × 220mm)
                  <br />
                  Logo positioned 15mm from left edge
                  <br />
                  10mm from top edge
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-headline text-xl font-semibold mb-4">Publication Specifications</h3>
              <div className="font-mono text-sm text-steel-gray space-y-4">
                <div>
                  <strong>Newsletter Print:</strong>
                  <br />
                  A4 portrait orientation
                  <br />
                  3mm bleed all sides
                  <br />
                  130gsm silk paper
                </div>
                <div>
                  <strong>Report Covers:</strong>
                  <br />
                  250gsm silk cover stock
                  <br />
                  Spot UV on signal elements
                  <br />
                  Perfect bound or saddle-stitched
                </div>
                <div>
                  <strong>Color Management:</strong>
                  <br />
                  ISO 12647-2 standard
                  <br />
                  Fogra 39 color profile
                  <br />
                  Rich black: C40 M30 Y30 K100
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Digital Requirements */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Digital Requirements</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
            <h3 className="font-headline text-xl font-semibold mb-4">Website Specifications</h3>
            <ul className="space-y-2">
              <li>
                <strong>Maximum width:</strong> 1400px container
              </li>
              <li>
                <strong>Grid system:</strong> 12-column responsive grid
              </li>
              <li>
                <strong>Breakpoints:</strong> 768px, 1024px, 1400px
              </li>
              <li>
                <strong>Load time:</strong> &lt; 3 seconds target
              </li>
              <li>
                <strong>Images:</strong> WebP format with fallbacks
              </li>
              <li>
                <strong>Accessibility:</strong> WCAG 2.1 AA compliance
              </li>
              <li>
                <strong>Performance:</strong> 90+ Lighthouse score
              </li>
            </ul>
          </div>

          <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
            <h3 className="font-headline text-xl font-semibold mb-4">Email Specifications</h3>
            <ul className="space-y-2">
              <li>
                <strong>Width:</strong> 600px maximum, mobile-responsive
              </li>
              <li>
                <strong>Images:</strong> 72dpi, optimized for email clients
              </li>
              <li>
                <strong>Fonts:</strong> Web-safe fallbacks required
              </li>
              <li>
                <strong>Testing:</strong> Litmus across 20+ clients
              </li>
              <li>
                <strong>Subject lines:</strong> 50 characters maximum
              </li>
              <li>
                <strong>Preview text:</strong> 90 characters optimal
              </li>
              <li>
                <strong>CTAs:</strong> Minimum 44px touch targets
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Accessibility Standards */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Accessibility Standards</h2>

        <div className="bg-signal-green/10 border border-signal-green p-8">
          <h3 className="font-headline text-xl font-semibold mb-4 text-signal-green">WCAG 2.1 AA Compliance</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-body font-medium mb-4">Color & Contrast</h4>
              <ul className="text-sm space-y-2">
                <li>• Minimum 4.5:1 contrast ratio for normal text</li>
                <li>• Minimum 3:1 contrast ratio for large text</li>
                <li>• Color not the only means of conveying information</li>
                <li>• Focus indicators clearly visible</li>
              </ul>
            </div>
            <div>
              <h4 className="font-body font-medium mb-4">Typography & Layout</h4>
              <ul className="text-sm space-y-2">
                <li>• Text can be resized up to 200% without loss of functionality</li>
                <li>• Line height minimum 1.5 times font size</li>
                <li>• Paragraph spacing minimum 2 times font size</li>
                <li>• Touch targets minimum 44px × 44px</li>
              </ul>
            </div>
            <div>
              <h4 className="font-body font-medium mb-4">Content Structure</h4>
              <ul className="text-sm space-y-2">
                <li>• Proper heading hierarchy (H1, H2, H3)</li>
                <li>• Alt text for all informative images</li>
                <li>• Descriptive link text</li>
                <li>• Keyboard navigation support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Control */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Quality Control</h2>

        <div className="bg-green-50 border border-green-200 border-l-4 border-l-signal-green p-8">
          <h3 className="text-signal-green font-semibold mb-4">✓ Pre-Publication Checklist</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-body font-medium mb-4">Visual Elements</h4>
              <ul className="space-y-2">
                <li>□ Logo placement and sizing correct</li>
                <li>□ Color values match brand specifications</li>
                <li>□ Typography hierarchy properly applied</li>
                <li>□ Signal detection elements present where appropriate</li>
                <li>□ Image resolution appropriate for medium</li>
                <li>□ Alt text provided for accessibility</li>
              </ul>
            </div>

            <div>
              <h4 className="font-body font-medium mb-4">Content Standards</h4>
              <ul className="space-y-2">
                <li>□ Editorial voice and tone guidelines followed</li>
                <li>□ Financial impact clearly stated</li>
                <li>□ Action items with specific timelines</li>
                <li>□ Data sources and confidence levels noted</li>
                <li>□ Litmus test criteria satisfied</li>
                <li>□ Professional review completed</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
