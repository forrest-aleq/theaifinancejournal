import { FilterSeal } from "@/components/filter-seal"
import { SignalBars } from "@/components/signal-bars"
import { SignalWave } from "@/components/signal-wave"

export default function SitePage() {
  return (
    <div className="min-h-screen bg-paper-white">
      {/* Top Bar */}
      <div className="bg-ink-black text-paper-white py-1">
        <div className="container-custom">
          <div className="flex items-center justify-between text-xs">
            <div>Friday, March 15, 2024</div>
            <div className="flex items-center gap-4">
              <span>Subscribe</span>
              <span>Sign In</span>
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="border-b border-ink-black">
        <div className="container-custom py-4">
          <div className="text-center mb-4">
            <h1 className="font-display text-6xl font-bold text-ink-black mb-2">AI Finance Weekly</h1>
            <div className="font-mono text-sm text-signal-red font-bold">Filter AI hype. Fund what works.</div>
          </div>
          
          <nav className="border-t border-ink-black pt-3">
            <div className="flex justify-center gap-8">
              <a href="#" className="font-body text-sm font-bold text-ink-black">Intelligence</a>
              <a href="#" className="font-body text-sm text-steel-gray hover:text-ink-black">Markets</a>
              <a href="#" className="font-body text-sm text-steel-gray hover:text-ink-black">Analysis</a>
              <a href="#" className="font-body text-sm text-steel-gray hover:text-ink-black">Playbooks</a>
              <a href="#" className="font-body text-sm text-steel-gray hover:text-ink-black">Newsletter</a>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container-custom py-6">
        
        {/* Lead Story */}
        <div className="border-b border-shadow-gray pb-6 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <FilterSeal size="small" signalStrength="HIGH" />
            <span className="bg-signal-red text-paper-white px-2 py-1 text-xs font-bold">BREAKING</span>
          </div>
          
          <h1 className="font-display text-5xl font-bold text-ink-black leading-tight mb-4">
            CFOs Brace for AI Budget Wars as Q2 Spending Surges 47%
          </h1>
          
          <p className="font-headline text-xl text-steel-gray mb-4">
            Enterprise AI spending accelerates beyond planned budgets as finance leaders face mounting pressure 
            to demonstrate ROI while competitors advance automation initiatives.
          </p>
          
          <div className="font-body text-sm text-steel-gray mb-4">
            By Sarah Chen | 2 hours ago
          </div>
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          
          {/* Story 1 */}
          <article className="border-b border-shadow-gray pb-4">
            <div className="flex items-center gap-2 mb-2">
              <FilterSeal size="small" signalStrength="MED" />
              <span className="bg-market-amber text-ink-black px-2 py-1 text-xs font-bold">MONITORING</span>
            </div>
            <h2 className="font-headline text-xl font-semibold text-ink-black mb-2">
              Treasury Teams Pause AI Rollouts After Compliance Review
            </h2>
            <p className="font-body text-sm text-steel-gray mb-2">
              Three major banks halt automation projects as regulators flag approval workflow gaps.
            </p>
            <div className="font-body text-xs text-steel-gray">4 min read</div>
          </article>

          {/* Story 2 */}
          <article className="border-b border-shadow-gray pb-4">
            <div className="flex items-center gap-2 mb-2">
              <FilterSeal size="small" signalStrength="HIGH" />
              <span className="bg-signal-green text-paper-white px-2 py-1 text-xs font-bold">CONFIRMED</span>
            </div>
            <h2 className="font-headline text-xl font-semibold text-ink-black mb-2">
              SAP Launches Direct ERP AI Integration
            </h2>
            <p className="font-body text-sm text-steel-gray mb-2">
              Eliminates manual data exports for forecasting and reporting workflows.
            </p>
            <div className="font-body text-xs text-steel-gray">3 min read</div>
          </article>

          {/* Story 3 */}
          <article className="border-b border-shadow-gray pb-4">
            <div className="flex items-center gap-2 mb-2">
              <FilterSeal size="small" signalStrength="LOW" />
              <span className="bg-noise-gray text-paper-white px-2 py-1 text-xs font-bold">FILTERED</span>
            </div>
            <h2 className="font-headline text-xl font-semibold text-ink-black mb-2">
              New FP&A Tools Promise "Zero-Touch" Forecasting
            </h2>
            <p className="font-body text-sm text-steel-gray mb-2">
              Marketing claims lack substantive case studies. Implementation requires 6+ month data training.
            </p>
            <div className="font-body text-xs text-steel-gray">2 min read</div>
          </article>
        </div>

        {/* More Stories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Left Column */}
          <div className="space-y-6">
            <h3 className="font-headline text-lg font-bold text-ink-black border-b border-ink-black pb-2">Latest Intelligence</h3>
            
            <article className="border-b border-shadow-gray pb-4">
              <h4 className="font-headline text-lg font-semibold text-ink-black mb-2">
                Microsoft Copilot Enterprise Pricing Shakes Up Q2 Budgets
              </h4>
              <p className="font-body text-sm text-steel-gray mb-2">
                New tier structure affects teams with 500+ users, forcing budget reallocation decisions.
              </p>
              <div className="font-body text-xs text-steel-gray">1 hour ago</div>
            </article>

            <article className="border-b border-shadow-gray pb-4">
              <h4 className="font-headline text-lg font-semibold text-ink-black mb-2">
                BlackRock Reports 23% Cost Reduction from AI Automation
              </h4>
              <p className="font-body text-sm text-steel-gray mb-2">
                Back-office processing automation delivers measurable results within 6 months.
              </p>
              <div className="font-body text-xs text-steel-gray">3 hours ago</div>
            </article>

            <article className="border-b border-shadow-gray pb-4">
              <h4 className="font-headline text-lg font-semibold text-ink-black mb-2">
                Salesforce Q1 AI Revenue Exceeds Analyst Forecasts
              </h4>
              <p className="font-body text-sm text-steel-gray mb-2">
                Einstein platform adoption accelerates among enterprise finance teams.
              </p>
              <div className="font-body text-xs text-steel-gray">5 hours ago</div>
            </article>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <h3 className="font-headline text-lg font-bold text-ink-black border-b border-ink-black pb-2">Market Signals</h3>
            
            <div className="bg-shadow-gray p-4">
              <h4 className="font-mono text-sm font-bold text-ink-black mb-3">AI ADOPTION METRICS</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Enterprise Adoption Rate</span>
                  <span className="font-mono text-signal-green">+23%</span>
                </div>
                <div className="flex justify-between">
                  <span>Avg Implementation Days</span>
                  <span className="font-mono">147</span>
                </div>
                <div className="flex justify-between">
                  <span>ROI Confidence Rate</span>
                  <span className="font-mono text-signal-red">34%</span>
                </div>
                <div className="flex justify-between">
                  <span>Budget Growth QoQ</span>
                  <span className="font-mono text-signal-green">+47%</span>
                </div>
              </div>
            </div>

            <div className="border-2 border-signal-red p-4">
              <h4 className="font-headline text-lg font-semibold text-ink-black mb-3">Subscribe to Intelligence Brief</h4>
              <p className="font-body text-sm text-steel-gray mb-3">
                Weekly analysis filtered through our FILTER framework.
              </p>
              <input 
                type="email" 
                placeholder="Enter email"
                className="w-full p-2 border border-shadow-gray mb-2 text-sm"
              />
              <button className="w-full bg-signal-red text-paper-white py-2 font-body text-sm font-semibold">
                Subscribe Free
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-ink-black mt-8 py-6">
        <div className="container-custom">
          <div className="flex justify-between items-center">
            <div>
              <div className="font-body text-lg font-bold text-ink-black">
                A<span className="text-signal-red">i</span>FW
              </div>
            </div>
            <div className="font-mono text-xs text-steel-gray">
              © 2024 AI Finance Weekly
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}