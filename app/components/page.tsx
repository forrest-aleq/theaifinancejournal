import { SignalBars } from "@/components/signal-bars"
import { SignalWave } from "@/components/signal-wave"
import { FilterSeal } from "@/components/filter-seal"

export default function ComponentsPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-16">
        <h1 className="font-display font-bold text-5xl text-ink-black mb-4">Component Library</h1>
        <SignalWave className="w-64 mb-6" />
        <p className="text-xl text-steel-gray max-w-3xl">
          Reusable components and patterns that maintain consistency across all AI Finance Weekly platforms and
          applications.
        </p>
      </div>

      {/* Editorial Quality Components */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Editorial Quality Components</h2>
        
        <div className="bg-data-white border border-grid-gray p-8 shadow-sm mb-8">
          <h3 className="font-headline text-xl font-semibold mb-4">FILTER Seal</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <FilterSeal size="large" signalStrength="HIGH" />
              </div>
              <div className="font-mono text-xs text-steel-gray">Large • HIGH Signal</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <FilterSeal size="medium" signalStrength="MED" />
              </div>
              <div className="font-mono text-xs text-steel-gray">Medium • MED Signal</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <FilterSeal size="small" signalStrength="LOW" />
              </div>
              <div className="font-mono text-xs text-steel-gray">Small • LOW Signal</div>
            </div>
          </div>
          <p className="text-sm text-steel-gray">
            Quality certification mark indicating content has passed all six FILTER gates. Appears on validated editorial content across all platforms.
          </p>
        </div>
      </section>

      {/* Signal Components */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Signal Detection Components</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
            <h3 className="font-headline text-xl font-semibold mb-4">Signal Strength Bars</h3>
            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-4">
                <SignalBars strength={5} />
                <span className="font-mono text-sm">HIGH CONFIDENCE</span>
              </div>
              <div className="flex items-center gap-4">
                <SignalBars strength={4} />
                <span className="font-mono text-sm">STRONG</span>
              </div>
              <div className="flex items-center gap-4">
                <SignalBars strength={3} />
                <span className="font-mono text-sm">MEDIUM</span>
              </div>
              <div className="flex items-center gap-4">
                <SignalBars strength={2} />
                <span className="font-mono text-sm">WEAK</span>
              </div>
              <div className="flex items-center gap-4">
                <SignalBars strength={1} />
                <span className="font-mono text-sm">LOW</span>
              </div>
            </div>
            <p className="text-sm text-steel-gray">
              Use to indicate editorial confidence levels and content quality ratings.
            </p>
          </div>

          <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
            <h3 className="font-headline text-xl font-semibold mb-4">Signal Waveforms</h3>
            <div className="space-y-4 mb-6">
              <SignalWave />
              <div className="h-1 bg-gradient-to-r from-authority-navy via-noise-gray to-authority-navy"></div>
              <div className="h-1 bg-gradient-to-r from-market-amber via-noise-gray to-market-amber"></div>
              <div className="h-1 bg-gradient-to-r from-signal-green via-noise-gray to-signal-green"></div>
            </div>
            <p className="text-sm text-steel-gray">
              Audio-inspired dividers and visual elements for section breaks and emphasis.
            </p>
          </div>
        </div>
      </section>

      {/* Intelligence Badges */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Intelligence Badges</h2>

        <div className="bg-data-white border border-grid-gray p-8 shadow-sm mb-8">
          <h3 className="font-headline text-xl font-semibold mb-6">Editorial Confidence Indicators</h3>
          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-4">
              <div className="inline-block bg-authority-navy text-paper-white px-4 py-2 font-mono text-xs relative">
                PASSES LITMUS TEST
                <div className="absolute left-0 top-1/2 transform -translate-x-full -translate-y-1/2 w-0 h-0 border-t-[6px] border-b-[6px] border-r-[6px] border-transparent border-r-authority-navy"></div>
              </div>
              <span className="text-sm text-steel-gray">High-confidence, actionable intelligence</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="inline-block bg-signal-red text-paper-white px-4 py-2 font-mono text-xs relative">
                ACTION REQUIRED
                <div className="absolute left-0 top-1/2 transform -translate-x-full -translate-y-1/2 w-0 h-0 border-t-[6px] border-b-[6px] border-r-[6px] border-transparent border-r-signal-red"></div>
              </div>
              <span className="text-sm text-steel-gray">Urgent decisions needed within 90 days</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="inline-block bg-market-amber text-ink-black px-4 py-2 font-mono text-xs relative">
                MONITORING
                <div className="absolute left-0 top-1/2 transform -translate-x-full -translate-y-1/2 w-0 h-0 border-t-[6px] border-b-[6px] border-r-[6px] border-transparent border-r-market-amber"></div>
              </div>
              <span className="text-sm text-steel-gray">Tracking developments, no immediate action</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="inline-block bg-signal-green text-paper-white px-4 py-2 font-mono text-xs relative">
                VALIDATED
                <div className="absolute left-0 top-1/2 transform -translate-x-full -translate-y-1/2 w-0 h-0 border-t-[6px] border-b-[6px] border-r-[6px] border-transparent border-r-signal-green"></div>
              </div>
              <span className="text-sm text-steel-gray">Proven ROI and implementation success</span>
            </div>
          </div>
        </div>
      </section>

      {/* Data Visualization Components */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Data Visualization</h2>

        <div className="bg-data-white border border-grid-gray p-8 shadow-sm grid-pattern mb-8">
          <h3 className="font-headline text-xl font-semibold mb-6">Chart with Signal Detection</h3>
          <div className="bg-data-white border border-grid-gray p-6">
            <div className="flex justify-between items-center mb-4">
              <span className="font-headline font-semibold">AI Implementation ROI</span>
              <SignalBars strength={4} />
            </div>
            <div className="h-32 relative border-l-2 border-b-2 border-terminal-black">
              <div className="absolute top-0 left-0 right-0 h-1/3 bg-noise-gray/10 flex items-center justify-center">
                <span className="font-mono text-xs text-noise-gray">NOISE FILTERED</span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-signal-red/5 flex items-end justify-center pb-4">
                <span className="font-mono text-xs text-signal-red">SIGNAL DETECTED</span>
              </div>
              <div
                className="absolute bottom-0 left-0 right-0 h-1 bg-signal-red"
                style={{ clipPath: "polygon(0% 100%, 20% 60%, 40% 80%, 60% 40%, 80% 70%, 100% 30%)" }}
              ></div>
            </div>
          </div>
          <p className="text-sm text-steel-gray mt-4">
            All charts include signal confidence indicators and noise filtering visualization.
          </p>
        </div>
      </section>

      {/* Terminal Components */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Terminal Components</h2>

        <div className="space-y-8">
          <div className="bg-terminal-black text-paper-white p-8 border-l-4 border-l-market-amber">
            <div className="text-market-amber font-semibold mb-4 font-mono">INTELLIGENCE BRIEFING</div>
            <div className="font-mono text-sm leading-relaxed">
              High-confidence analysis indicates 73% of Fortune 500 CFOs will increase AI budgets by Q4 2025.
              <br />
              Recommended action: Prepare budget justification frameworks within 60 days.
            </div>
          </div>

          <div className="bg-terminal-black text-paper-white p-8 border-l-4 border-l-signal-red">
            <div className="text-signal-red font-semibold mb-4 font-mono">URGENT SIGNAL DETECTED</div>
            <div className="font-mono text-sm leading-relaxed">
              Breaking: OpenAI enterprise pricing changes affect 40% of current implementations.
              <br />
              Finance teams report immediate budget review requirements.
            </div>
          </div>
        </div>
      </section>

      {/* Layout Components */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Layout Components</h2>

        <div className="space-y-8">
          <div className="bg-newsprint-cream border border-shadow-gray p-8">
            <h3 className="font-headline text-xl font-semibold mb-4">Editorial Card</h3>
            <p className="text-steel-gray mb-4">
              Used for editorial content, analysis, and commentary sections. Provides warm, readable background for
              longer-form content.
            </p>
            <div className="font-mono text-xs text-steel-gray">
              Background: Newsprint Cream (#FAF8F3) • Border: Shadow Gray (#E2E8F0)
            </div>
          </div>

          <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
            <h3 className="font-headline text-xl font-semibold mb-4">Specification Card</h3>
            <p className="text-steel-gray mb-4">
              Clean, professional container for technical specifications, data, and structured information.
            </p>
            <div className="font-mono text-xs text-steel-gray">
              Background: Data White (#FFFFFF) • Border: Grid Gray (#E1E5E9) • Shadow: 0 1px 3px rgba(0,0,0,0.1)
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
