import { FilterSeal } from "@/components/filter-seal"
import { SignalWave } from "@/components/signal-wave"
import { SignalBars } from "@/components/signal-bars"
import Link from "next/link"

export default function FilterSealPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-16">
        <div className="mb-4">
          <Link href="/" className="text-steel-gray hover:text-ink-black font-body text-sm">
            ← Back to Design System
          </Link>
        </div>
        <h1 className="font-display font-bold text-5xl text-ink-black mb-4">FILTER Seal Implementation</h1>
        <SignalWave className="w-64 mb-6" />
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="font-mono text-steel-gray uppercase tracking-wider text-sm mb-2">
              Content Quality Certification System
            </p>
            <p className="font-headline text-2xl text-authority-navy font-semibold">
              Visual guarantee of editorial rigor and financial materiality
            </p>
          </div>
          <div className="text-right font-mono text-sm text-steel-gray">
            <div>Version 1.0</div>
            <div>July 2025</div>
            <div>Editorial Standards</div>
          </div>
        </div>

        <div className="bg-terminal-black text-paper-white p-8">
          <div className="font-mono text-xs text-market-amber mb-3 uppercase">FILTER Framework</div>
          <div className="space-y-2 text-sm">
            <div>→ F: Financial Impact - Affects P&L within 12 months</div>
            <div>→ I: Implementable Now - Actionable within 30-60 days</div>
            <div>→ L: Low Ambiguity - Uses precise technical terms</div>
            <div>→ T: Tangible Evidence - Backed by verifiable sources</div>
            <div>→ E: Emerging/New - Represents new development</div>
            <div>→ R: Readable/Clear - Under 180 words with clear action</div>
          </div>
        </div>
      </div>

      {/* Size Demonstrations */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">
          Size Variants & Signal Strength
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Large Size */}
          <div className="bg-data-white border border-grid-gray p-8 shadow-sm text-center">
            <h3 className="font-body font-semibold mb-6">Large Size (60px)</h3>
            <div className="flex justify-center mb-6">
              <FilterSeal size="large" signalStrength="HIGH" />
            </div>
            <div className="text-sm text-steel-gray mb-4">
              Used in newsletter headers, main article headlines, and featured content
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-center gap-4">
                <FilterSeal size="large" signalStrength="HIGH" />
                <span className="text-xs">HIGH Signal</span>
              </div>
              <div className="flex items-center justify-center gap-4">
                <FilterSeal size="large" signalStrength="MED" />
                <span className="text-xs">MED Signal</span>
              </div>
              <div className="flex items-center justify-center gap-4">
                <FilterSeal size="large" signalStrength="LOW" />
                <span className="text-xs">LOW Signal</span>
              </div>
            </div>
          </div>

          {/* Medium Size */}
          <div className="bg-data-white border border-grid-gray p-8 shadow-sm text-center">
            <h3 className="font-body font-semibold mb-6">Medium Size (36px)</h3>
            <div className="flex justify-center mb-6">
              <FilterSeal size="medium" signalStrength="MED" />
            </div>
            <div className="text-sm text-steel-gray mb-4">
              Used in content cards, social media posts, and inline content blocks
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-center gap-4">
                <FilterSeal size="medium" signalStrength="HIGH" />
                <span className="text-xs">HIGH Signal</span>
              </div>
              <div className="flex items-center justify-center gap-4">
                <FilterSeal size="medium" signalStrength="MED" />
                <span className="text-xs">MED Signal</span>
              </div>
              <div className="flex items-center justify-center gap-4">
                <FilterSeal size="medium" signalStrength="LOW" />
                <span className="text-xs">LOW Signal</span>
              </div>
            </div>
          </div>

          {/* Small Size */}
          <div className="bg-data-white border border-grid-gray p-8 shadow-sm text-center">
            <h3 className="font-body font-semibold mb-6">Small Size (24px)</h3>
            <div className="flex justify-center mb-6">
              <FilterSeal size="small" signalStrength="LOW" />
            </div>
            <div className="text-sm text-steel-gray mb-4">
              Used in list items, thumbnails, and space-constrained layouts
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-center gap-4">
                <FilterSeal size="small" signalStrength="HIGH" />
                <span className="text-xs">HIGH Signal</span>
              </div>
              <div className="flex items-center justify-center gap-4">
                <FilterSeal size="small" signalStrength="MED" />
                <span className="text-xs">MED Signal</span>
              </div>
              <div className="flex items-center justify-center gap-4">
                <FilterSeal size="small" signalStrength="LOW" />
                <span className="text-xs">LOW Signal</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Examples */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">
          Content Integration Examples
        </h2>

        {/* Newsletter Example */}
        <h3 className="font-headline text-xl font-medium text-ink-black mb-6">Newsletter Content Block</h3>
        <div className="bg-newsprint-cream border border-shadow-gray p-8 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="font-mono text-xs text-steel-gray uppercase tracking-wider mb-2">Opening Pulse</div>
              <h4 className="font-headline text-2xl font-semibold text-authority-navy">
                Microsoft Copilot for Finance Forces Emergency Budget Reviews
              </h4>
            </div>
            <FilterSeal size="large" signalStrength="HIGH" />
          </div>
          
          <div className="space-y-4 text-steel-gray">
            <p>
              <strong>Signal detected:</strong> Microsoft's surprise $30/user/month pricing for Copilot Finance
              triggered emergency budget reviews at 67% of Fortune 500 companies.
            </p>
            
            <p>
              <strong>Implication:</strong> Q3 software budgets face 40-60% variance from unplanned AI tooling costs, 
              forcing immediate vendor consolidation decisions.
            </p>
            
            <p>
              <strong>Action:</strong> Review Q3 budgets by July 15. Choose between specialized tools vs. 
              enterprise platform consolidation within 90 days.
            </p>
          </div>

          <div className="flex items-center justify-between mt-6 pt-4 border-t border-shadow-gray">
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs text-steel-gray">Sources: 2 Primary, 1 Secondary</span>
              <SignalBars strength={5} />
            </div>
            <div className="font-mono text-xs text-steel-gray">Implementation: 2-4 weeks | Risk: Medium</div>
          </div>
        </div>

        {/* Website Card Example */}
        <h3 className="font-headline text-xl font-medium text-ink-black mb-6">Website Content Card</h3>
        <div className="bg-data-white border border-grid-gray shadow-sm overflow-hidden mb-8">
          <div className="flex items-center justify-between p-6 border-b border-shadow-gray">
            <div>
              <div className="font-mono text-xs text-steel-gray uppercase tracking-wider mb-1">Signal Stack</div>
              <h4 className="font-body font-semibold text-lg">AI Compliance Costs Jump 23% in Q2</h4>
            </div>
            <FilterSeal size="medium" signalStrength="MED" />
          </div>
          
          <div className="p-6">
            <p className="text-steel-gray mb-4">
              New EU regulations hitting finance teams harder than expected. CFOs should budget an extra 
              15-20% for compliance tooling in Q4 planning cycles.
            </p>
            
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-3">
                <span className="font-mono text-steel-gray">Impact: Medium</span>
                <SignalBars strength={3} />
              </div>
              <span className="font-mono text-steel-gray">Timeline: 8-12 weeks</span>
            </div>
          </div>
        </div>

        {/* Mobile List Example */}
        <h3 className="font-headline text-xl font-medium text-ink-black mb-6">Mobile List Item</h3>
        <div className="bg-data-white border border-grid-gray shadow-sm">
          <div className="flex items-center gap-4 p-4 border-b border-shadow-gray">
            <FilterSeal size="small" signalStrength="LOW" />
            <div className="flex-1">
              <h5 className="font-body font-medium text-sm">Anthropic Announces Claude Enterprise</h5>
              <p className="text-xs text-steel-gray">Security features may influence enterprise AI procurement cycles</p>
            </div>
            <SignalBars strength={2} />
          </div>
          <div className="flex items-center gap-4 p-4 border-b border-shadow-gray">
            <FilterSeal size="small" signalStrength="HIGH" />
            <div className="flex-1">
              <h5 className="font-body font-medium text-sm">Fed Guidance on AI Risk Management</h5>
              <p className="text-xs text-steel-gray">New compliance requirements affect Q4 audit preparations</p>
            </div>
            <SignalBars strength={4} />
          </div>
          <div className="flex items-center gap-4 p-4">
            <FilterSeal size="small" signalStrength="MED" />
            <div className="flex-1">
              <h5 className="font-body font-medium text-sm">OpenAI API Cost Changes</h5>
              <p className="text-xs text-steel-gray">Pricing adjustments may require budget reallocation</p>
            </div>
            <SignalBars strength={3} />
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">
          Technical Implementation
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-terminal-black text-paper-white p-8">
            <h3 className="font-mono text-xs text-market-amber mb-4 uppercase">React Component Usage</h3>
            <pre className="font-mono text-sm text-paper-white overflow-x-auto">
{`import { FilterSeal } from "@/components/filter-seal"

// Basic usage
<FilterSeal 
  size="medium" 
  signalStrength="HIGH" 
/>

// With custom date
<FilterSeal 
  size="large"
  signalStrength="MED"
  passedDate={new Date('2025-07-15')}
  showDate={true}
  className="custom-styles"
/>`}
            </pre>
          </div>

          <div className="bg-data-white border border-grid-gray p-8">
            <h3 className="font-body font-semibold mb-4">Props & Configuration</h3>
            <div className="space-y-3 text-sm">
              <div>
                <strong>size:</strong> 'small' | 'medium' | 'large'
                <div className="text-steel-gray">Controls overall seal dimensions</div>
              </div>
              <div>
                <strong>signalStrength:</strong> 'HIGH' | 'MED' | 'LOW'
                <div className="text-steel-gray">Determines checkmark color (red for HIGH)</div>
              </div>
              <div>
                <strong>passedDate:</strong> Date
                <div className="text-steel-gray">Date when content passed FILTER gates</div>
              </div>
              <div>
                <strong>showDate:</strong> boolean
                <div className="text-steel-gray">Whether to display date below seal</div>
              </div>
              <div>
                <strong>className:</strong> string
                <div className="text-steel-gray">Additional CSS classes for customization</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-newsprint-cream border border-shadow-gray p-8 mt-8">
          <h3 className="font-body font-semibold mb-4">Responsive Behavior</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div>
              <h4 className="font-medium mb-2">Small Size (24px)</h4>
              <ul className="text-steel-gray space-y-1">
                <li>• Hex + checkmark only</li>
                <li>• No "PASSED" text</li>
                <li>• No date display</li>
                <li>• Optimal for mobile lists</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Medium Size (36px)</h4>
              <ul className="text-steel-gray space-y-1">
                <li>• Full seal with text</li>
                <li>• Date below seal</li>
                <li>• Balanced readability</li>
                <li>• Default for content cards</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Large Size (60px)</h4>
              <ul className="text-steel-gray space-y-1">
                <li>• Maximum detail visible</li>
                <li>• Clear typography</li>
                <li>• Premium positioning</li>
                <li>• Newsletter headers</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Guidelines */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">
          Editorial Guidelines
        </h2>

        <div className="bg-terminal-black text-paper-white p-8 mb-8">
          <div className="font-mono text-xs text-market-amber mb-4 uppercase">Gate Validation Requirements</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
            <div className="space-y-3">
              <div>
                <strong className="text-signal-red">F - Financial Impact</strong>
                <div>Must affect P&L, cash flow, or compliance costs within 12 months</div>
              </div>
              <div>
                <strong className="text-signal-red">I - Implementable Now</strong>
                <div>Actionable steps possible within 30-60 days with named tools/processes</div>
              </div>
              <div>
                <strong className="text-signal-red">L - Low Ambiguity</strong>
                <div>Precise technical terms, specific data formats, clear terminology</div>
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <strong className="text-signal-red">T - Tangible Evidence</strong>
                <div>Verifiable sources, case studies, regulatory filings, or pilot data</div>
              </div>
              <div>
                <strong className="text-signal-red">E - Emerging/New</strong>
                <div>Represents new development, not rehashed existing information</div>
              </div>
              <div>
                <strong className="text-signal-red">R - Readable/Clear</strong>
                <div>Under 180 words with explicit "So what" and "Next step"</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-data-white border border-grid-gray p-6">
            <h3 className="font-body font-semibold mb-4 text-green-700">✅ Seal Approved Content</h3>
            <div className="space-y-3 text-sm text-steel-gray">
              <p>
                <strong>Example:</strong> "OpenAI's enterprise pricing at $30/user/month increases Q3 AI 
                budgets by 40-60% for 100+ person teams. CFOs report emergency budget reviews at 67% 
                of Fortune 500 companies. Action required: Budget adjustment by July 15."
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>Specific financial impact (40-60% increase)</li>
                <li>Clear timeline (Q3, July 15)</li>
                <li>Verifiable data (67% Fortune 500)</li>
                <li>Actionable directive (budget adjustment)</li>
              </ul>
            </div>
          </div>

          <div className="bg-data-white border border-grid-gray p-6">
            <h3 className="font-body font-semibold mb-4 text-red-700">❌ Seal Rejected Content</h3>
            <div className="space-y-3 text-sm text-steel-gray">
              <p>
                <strong>Example:</strong> "AI is revolutionizing finance with incredible new breakthroughs! 
                Industry experts believe this could be a game-changer for the future. Finance leaders 
                should explore these exciting possibilities."
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>Vague impact claims ("revolutionizing")</li>
                <li>No specific timeline ("future")</li>
                <li>Unverified sources ("experts believe")</li>
                <li>No actionable steps ("explore")</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Final Implementation Status */}
      <div className="bg-terminal-black text-paper-white p-8 text-center">
        <h2 className="font-headline text-2xl font-semibold mb-4 text-paper-white">FILTER Seal Implementation Complete</h2>
        <SignalWave className="w-48 mx-auto mb-4" />
        <p className="text-lg mb-2">Content Quality Certification System Ready for Deployment</p>
        <p className="opacity-80 mb-4">
          Editorial workflow integration ensures every published piece meets our six-gate rigor standard.
        </p>

        <div className="font-mono text-sm opacity-70">
          React Component • Cross-Platform Compatibility • Editorial Integration
          <br />
          Signal Detection • Trust Markers • Brand Differentiation
        </div>
      </div>
    </div>
  )
}