import { ColorSwatch } from "@/components/color-swatch"
import { SignalBars } from "@/components/signal-bars"
import { SignalWave } from "@/components/signal-wave"

export default function FoundationsPage() {
  return (
    <div className="container-custom">
      {/* Header */}
      <div className="section-spacing">
        <h1 className="text-display mb-4">Brand Foundations</h1>
        <SignalWave className="w-64 mb-6" />
        <p className="text-xl text-steel-gray max-w-3xl">
          The core elements that define AI Finance Weekly's visual identity and brand authority. Every element designed
          to reinforce our mission of signal detection intelligence.
        </p>
      </div>

      {/* Brand Strategy */}
      <section className="section-spacing">
        <h2 className="text-h2 mb-8">Brand Strategy & Positioning</h2>

        <div className="editorial-card mb-8">
          <h4 className="text-h4 mb-4">Brand Promise</h4>
          <p className="text-lg mb-4">
            "Every AI development filtered through one brutal question: does this change how finance teams operate this
            quarter?"
          </p>
          <p className="text-steel-gray">
            AI Finance Weekly is the default intelligence source for finance professionals who care about doing great
            work and staying ahead of AI developments. We are the Perplexity for the top 25% of finance leaders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="spec-card">
            <h4 className="text-h4 text-signal-red mb-4">What We Are</h4>
            <ul className="space-y-2 text-steel-gray">
              <li>Signal detection intelligence</li>
              <li>Finance-first analysis</li>
              <li>Actionable insights</li>
              <li>Professional authority</li>
              <li>Editorial filtering</li>
              <li>Strategic intelligence</li>
            </ul>
          </div>

          <div className="spec-card">
            <h4 className="text-h4 text-authority-navy mb-4">What We're Not</h4>
            <ul className="space-y-2 text-steel-gray">
              <li>General AI news</li>
              <li>Consumer-focused content</li>
              <li>Hype and speculation</li>
              <li>Tech blog coverage</li>
              <li>Unfiltered information</li>
              <li>Generic business advice</li>
            </ul>
          </div>

          <div className="spec-card">
            <h4 className="text-h4 text-market-amber mb-4">Our Edge</h4>
            <ul className="space-y-2 text-steel-gray">
              <li>Finance practitioner lens</li>
              <li>Litmus test filtering</li>
              <li>ROI-focused analysis</li>
              <li>C-suite credibility</li>
              <li>Implementation focus</li>
              <li>Quarterly timeline relevance</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="section-spacing">
        <h3 className="text-h3 mb-6">Target Audience</h3>
        <div className="terminal-box">
          <div className="text-market-amber font-semibold mb-4 font-mono">PRIMARY AUDIENCE PROFILE</div>
          <div className="space-y-2 font-mono text-sm leading-relaxed">
            <div>→ Finance professionals (CFOs, Controllers, FP&A leads, Finance VPs)</div>
            <div>→ Care about doing great work and professional excellence</div>
            <div>→ Need to stay current on AI developments affecting finance</div>
            <div>→ Value filtered intelligence over raw information</div>
            <div>→ Make budget and technology decisions</div>
            <div>→ Time-pressed, need actionable insights</div>
            <div>→ Appreciate both authority and accessibility</div>
          </div>
        </div>
      </section>

      {/* Brand Values & Personality */}
      <section className="section-spacing">
        <h3 className="text-h3 mb-6">Brand Values & Personality</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="editorial-card">
            <h4 className="text-h4 mb-4">Our Values</h4>
            <ul className="space-y-3">
              <li>
                <strong>Signal over Noise:</strong> Ruthless editorial filtering
              </li>
              <li>
                <strong>Finance First:</strong> Professional practitioner perspective
              </li>
              <li>
                <strong>Actionable Intelligence:</strong> Everything must be implementable
              </li>
              <li>
                <strong>Authority:</strong> C-suite credibility and gravitas
              </li>
              <li>
                <strong>Accessibility:</strong> Complex topics made clear
              </li>
            </ul>
          </div>

          <div className="editorial-card">
            <h4 className="text-h4 mb-4">Brand Personality</h4>
            <ul className="space-y-3">
              <li>
                <strong>Authoritative</strong> but not intimidating
              </li>
              <li>
                <strong>Analytical</strong> but not academic
              </li>
              <li>
                <strong>Professional</strong> but not sterile
              </li>
              <li>
                <strong>Confident</strong> but not arrogant
              </li>
              <li>
                <strong>Focused</strong> but not narrow
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Color System */}
      <section className="section-spacing">
        <h2 className="text-h2 mb-8">Color Authority System</h2>
        <p className="text-steel-gray mb-8 max-w-3xl">
          Dual color system: warm editorial authority and crisp data intelligence for maximum impact and clarity. Click
          any color code to copy to clipboard.
        </p>

        <h3 className="text-h3 mb-6">Primary Brand Colors</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <ColorSwatch
            name="Ink Black"
            hex="#0A0A0A"
            rgb="10, 10, 10"
            cmyk="0, 0, 0, 96"
            pantone="Black 6 C"
            description="Headlines, authority, primary text. Maximum sophistication and power."
          />
          <ColorSwatch
            name="Signal Red"
            hex="#C41E3A"
            rgb="196, 30, 58"
            cmyk="0, 85, 70, 23"
            pantone="18-1664 TPX"
            description="Urgent insights, breaking analysis. Use sparingly for maximum impact."
          />
          <ColorSwatch
            name="Authority Navy"
            hex="#1A1A2E"
            rgb="26, 26, 46"
            cmyk="43, 43, 0, 82"
            pantone="19-3832 TPX"
            description="Financial data, trusted information, deep analysis sections."
          />
        </div>

        <h3 className="text-h3 mb-6">Editorial System Colors</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <ColorSwatch
            name="Newsprint Cream"
            hex="#FAF8F3"
            rgb="250, 248, 243"
            cmyk="0, 1, 3, 2"
            pantone="11-0105 TPX"
            description="Newsletter backgrounds, editorial content, reading comfort."
          />
          <ColorSwatch
            name="Market Amber"
            hex="#B8860B"
            rgb="184, 134, 11"
            cmyk="0, 27, 94, 28"
            pantone="7548 C"
            description="Financial highlights, key metrics, actionable insights."
          />
        </div>

        <h3 className="text-h3 mb-6">Data Intelligence System Colors</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <ColorSwatch
            name="Data White"
            hex="#FFFFFF"
            rgb="255, 255, 255"
            cmyk="0, 0, 0, 0"
            pantone="11-4001 TPX"
            description="Chart backgrounds, data visualization, maximum contrast."
          />
          <ColorSwatch
            name="Grid Gray"
            hex="#E1E5E9"
            rgb="225, 229, 233"
            cmyk="3, 2, 0, 9"
            pantone="14-4102 TPX"
            description="Chart grids, borders, data structure visualization."
          />
          <ColorSwatch
            name="Terminal Black"
            hex="#0F1419"
            rgb="15, 20, 25"
            cmyk="40, 20, 0, 90"
            pantone="19-4110 TPX"
            description="Data intelligence boxes, terminal aesthetic, technical precision."
          />
        </div>

        <h3 className="text-h3 mb-6">Supporting Colors</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <ColorSwatch
            name="Steel Gray"
            hex="#4A5568"
            rgb="74, 85, 104"
            description="Secondary text, subtle elements."
          />
          <ColorSwatch
            name="Shadow Gray"
            hex="#E2E8F0"
            rgb="226, 232, 240"
            description="Borders, dividers, light backgrounds."
          />
          <ColorSwatch
            name="Noise Gray"
            hex="#64748B"
            rgb="100, 116, 139"
            description="Filtered content, noise indicators."
          />
          <ColorSwatch
            name="Signal Green"
            hex="#059669"
            rgb="5, 150, 105"
            description="Success states, positive indicators."
          />
        </div>
      </section>

      {/* Typography System */}
      <section className="section-spacing">
        <h2 className="text-h2 mb-8">Typography System</h2>
        <p className="text-steel-gray mb-8 max-w-3xl">
          Professional typography hierarchy balancing editorial authority with digital clarity.
        </p>

        <div className="bg-newsprint-cream p-8 mb-8">
          <h3 className="text-h3 mb-6">Font Hierarchy</h3>

          <div className="space-y-8">
            <div>
              <div className="font-display text-4xl font-bold text-ink-black mb-2">Playfair Display (Display)</div>
              <p className="text-steel-gray text-sm">
                Display headlines, mastheads, editorial authority. Elegant serif with strong presence for premium
                applications.
              </p>
            </div>

            <div>
              <div className="font-headline text-2xl font-semibold text-ink-black mb-2">Source Serif 4 (Headlines)</div>
              <p className="text-steel-gray text-sm">
                Article headlines, subheadings, editorial content. Newspaper heritage with modern clarity.
              </p>
            </div>

            <div>
              <div className="font-body text-lg text-ink-black mb-2">GT America (Body)</div>
              <p className="text-steel-gray text-sm">
                Body text, UI elements, digital applications. Clean, professional, highly legible sans-serif.
              </p>
            </div>

            <div>
              <div className="font-mono text-base text-ink-black mb-2">JetBrains Mono (Data)</div>
              <p className="text-steel-gray text-sm">
                Financial data, code, technical precision. Open-source monospace designed for data clarity and terminal
                credibility.
              </p>
            </div>
          </div>
        </div>

        {/* Typography Example */}
        <div className="bg-data-white border border-grid-gray p-8 border-l-4 border-l-signal-red">
          <div className="font-display text-4xl font-bold text-ink-black leading-tight mb-4">
            CFOs Brace for AI Budget Wars
          </div>
          <div className="font-headline text-xl text-steel-gray mb-4">
            Enterprise spending surge forces finance leaders to pick winners and losers
          </div>
          <div className="font-body text-base text-ink-black leading-relaxed mb-4">
            Finance leaders across Fortune 500 companies are facing unprecedented pressure to allocate AI budgets while
            demonstrating clear ROI. Our analysis of 200+ CFO decisions reveals three critical patterns that separate
            successful implementations from expensive failures.
          </div>
          <div className="font-mono text-sm text-authority-navy bg-data-gray p-4 border-l-4 border-l-market-amber">
            AVERAGE AI BUDGET INCREASE: +47% QoQ | MEDIAN ROI TIMELINE: 18 months | SUCCESS RATE: 34%
          </div>
        </div>
      </section>

      {/* Logo System */}
      <section className="section-spacing">
        <h2 className="text-h2 mb-8">Logo System & Variations</h2>
        <p className="text-steel-gray mb-8 max-w-3xl">
          Complete logo system designed for maximum flexibility across all platforms while maintaining consistent brand
          recognition.
        </p>

        <h3 className="text-h3 mb-6">Primary Wordmarks</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-newsprint-cream border border-shadow-gray p-8 text-center">
            <div className="font-display text-4xl font-bold text-ink-black mb-2">AI Finance Weekly</div>
            <SignalWave className="w-32 mx-auto mb-4" />
            <div className="font-mono text-xs text-steel-gray uppercase tracking-wider">Signal • Not • Noise</div>
            <div className="mt-4 text-sm text-steel-gray">
              <strong>Editorial Serif Wordmark</strong>
              <br />
              Newsletter, print, premium applications
            </div>
          </div>

          <div className="bg-newsprint-cream border border-shadow-gray p-8 text-center">
            <div className="font-body text-3xl font-semibold text-ink-black mb-2">AI Finance Weekly</div>
            <div className="flex justify-center mb-4">
              <SignalBars strength={5} />
            </div>
            <div className="font-mono text-xs text-steel-gray uppercase tracking-wider">Intelligence Platform</div>
            <div className="mt-4 text-sm text-steel-gray">
              <strong>Digital Sans Wordmark</strong>
              <br />
              Web, mobile, digital applications
            </div>
          </div>
        </div>

        <h3 className="text-h3 mb-6">Monogram System</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-newsprint-cream border border-shadow-gray p-8 text-center">
            <div className="font-display text-5xl font-extrabold text-ink-black mb-4">
              A<span className="text-signal-red">i</span>FW
            </div>
            <div className="text-sm text-steel-gray">
              <strong>Editorial Serif Monogram</strong>
              <br />
              Premium applications, stationery
            </div>
          </div>

          <div className="bg-newsprint-cream border border-shadow-gray p-8 text-center">
            <div className="font-body text-5xl font-bold text-ink-black mb-4">
              A<span className="text-signal-red">i</span>FW
            </div>
            <div className="text-sm text-steel-gray">
              <strong>Digital Sans Monogram</strong>
              <br />
              Social media, avatars, apps
            </div>
          </div>

          <div className="bg-newsprint-cream border border-shadow-gray p-8 text-center">
            <div className="bg-terminal-black text-paper-white p-4 inline-block mb-4">
              <div className="font-body text-3xl font-bold">
                A<span className="text-signal-red">i</span>FW
              </div>
              <div className="h-0.5 bg-signal-red w-4/5 mt-2"></div>
            </div>
            <div className="text-sm text-steel-gray">
              <strong>Terminal Block Monogram</strong>
              <br />
              Dark backgrounds, tech contexts
            </div>
          </div>
        </div>
      </section>

      {/* Signal Detection Elements */}
      <section className="section-spacing">
        <h2 className="text-h2 mb-8">Signal Detection Visual Language</h2>
        <p className="text-steel-gray mb-8 max-w-3xl">
          Our signature visual system that reinforces the core mission of filtering signal from noise.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="spec-card">
            <h4 className="text-h4 mb-4">Signal Strength Indicators</h4>
            <div className="space-y-4 mb-4">
              <div className="flex items-center gap-4">
                <SignalBars strength={5} />
                <span className="font-mono text-sm">HIGH</span>
              </div>
              <div className="flex items-center gap-4">
                <SignalBars strength={3} />
                <span className="font-mono text-sm">MEDIUM</span>
              </div>
              <div className="flex items-center gap-4">
                <SignalBars strength={1} />
                <span className="font-mono text-sm">LOW</span>
              </div>
            </div>
            <p className="text-sm text-steel-gray">Visual hierarchy for content confidence and editorial filtering</p>
          </div>

          <div className="spec-card">
            <h4 className="text-h4 mb-4">Waveform Elements</h4>
            <div className="space-y-2 mb-4">
              <SignalWave />
              <div className="h-1 bg-gradient-to-r from-authority-navy via-noise-gray to-authority-navy"></div>
              <div className="h-1 bg-gradient-to-r from-market-amber via-noise-gray to-market-amber"></div>
            </div>
            <p className="text-sm text-steel-gray">
              Audio-inspired elements for dividers and signal detection visualization
            </p>
          </div>

          <div className="spec-card">
            <h4 className="text-h4 mb-4">Intelligence Badges</h4>
            <div className="space-y-2 mb-4">
              <div className="inline-block bg-authority-navy text-paper-white px-3 py-1 font-mono text-xs relative">
                PASSES LITMUS TEST
                <div className="absolute left-0 top-1/2 transform -translate-x-full -translate-y-1/2 w-0 h-0 border-t-3 border-b-3 border-r-2 border-transparent border-r-authority-navy"></div>
              </div>
              <br />
              <div className="inline-block bg-signal-red text-paper-white px-3 py-1 font-mono text-xs relative">
                ACTION REQUIRED
                <div className="absolute left-0 top-1/2 transform -translate-x-full -translate-y-1/2 w-0 h-0 border-t-3 border-b-3 border-r-2 border-transparent border-r-signal-red"></div>
              </div>
              <br />
              <div className="inline-block bg-market-amber text-ink-black px-3 py-1 font-mono text-xs relative">
                MONITORING
                <div className="absolute left-0 top-1/2 transform -translate-x-full -translate-y-1/2 w-0 h-0 border-t-3 border-b-3 border-r-2 border-transparent border-r-market-amber"></div>
              </div>
            </div>
            <p className="text-sm text-steel-gray">Military-inspired confidence indicators for editorial decisions</p>
          </div>
        </div>
      </section>
    </div>
  )
}
