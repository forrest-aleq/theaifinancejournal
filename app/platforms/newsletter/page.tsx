import { SignalBars } from "@/components/signal-bars"
import { SignalWave } from "@/components/signal-wave"
import Link from "next/link"

export default function NewsletterPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-16">
        <Link href="/platforms" className="text-steel-gray hover:text-ink-black mb-4 inline-block">
          ← Back to Platforms
        </Link>
        <h1 className="font-display font-bold text-5xl text-ink-black mb-4">Newsletter Design System</h1>
        <SignalWave className="w-64 mb-6" />
        <p className="text-xl text-steel-gray max-w-3xl">
          Complete design system for aifinanceweekly.org newsletter including intelligence briefing layouts, signal
          detection headers, and editorial specifications.
        </p>
      </div>

      {/* Newsletter Layout Demo */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Intelligence Briefing Layout</h2>

        <div className="bg-data-gray p-8 border border-grid-gray">
          <div className="bg-newsprint-cream p-12 border border-shadow-gray max-w-4xl mx-auto">
            {/* Masthead */}
            <div className="text-center border-b-4 border-ink-black pb-8 mb-8 relative">
              <div className="font-display text-5xl font-extrabold text-ink-black mb-3">AI Finance Weekly</div>
              <div className="font-mono text-sm text-steel-gray uppercase tracking-widest mb-4">
                Intelligence Platform
              </div>
              <div className="font-body text-base text-steel-gray">
                Wednesday, July 2, 2025 • Issue No. 127 • aifinanceweekly.org
              </div>
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2 w-64 h-2 bg-signal-red"></div>
            </div>

            {/* Signal Header */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="inline-block bg-authority-navy text-paper-white px-4 py-2 font-mono text-sm relative">
                  HIGH SIGNAL DETECTED
                  <div className="absolute left-0 top-1/2 transform -translate-x-full -translate-y-1/2 w-0 h-0 border-t-[8px] border-b-[8px] border-r-[8px] border-transparent border-r-authority-navy"></div>
                </div>
                <SignalBars strength={5} />
              </div>
              <div className="font-mono text-xs text-steel-gray uppercase tracking-wider">
                Confidence: 94% • Sources: 12 • Validation: Complete
              </div>
            </div>

            {/* Lead Story */}
            <div className="mb-8">
              <div className="font-headline text-3xl font-bold text-ink-black leading-tight mb-4">
                OpenAI Enterprise Push Triggers Emergency CFO Budget Reviews
              </div>
              <div className="font-body text-xl text-steel-gray mb-4 leading-relaxed">
                New enterprise pricing structure forces finance teams to choose between vendor consolidation and
                specialized tools as Q3 software budgets face unprecedented pressure across Fortune 500 companies.
              </div>
              <div className="flex items-center gap-4 mb-6">
                <div className="font-body text-sm text-steel-gray uppercase tracking-wide">
                  Intelligence Analysis • AIFW Research Team
                </div>
                <div className="font-mono text-xs text-steel-gray">Published: 07.02.2025 06:00 EST</div>
              </div>
            </div>

            {/* Key Metrics Box */}
            <div className="bg-data-white border-2 border-grid-gray p-6 mb-8">
              <div className="font-mono text-xs text-steel-gray uppercase tracking-wider mb-3">
                Financial Impact Analysis
              </div>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="font-mono text-2xl font-bold text-signal-red">+47%</div>
                  <div className="font-mono text-xs text-steel-gray">Avg Budget Increase</div>
                </div>
                <div className="text-center">
                  <div className="font-mono text-2xl font-bold text-authority-navy">18mo</div>
                  <div className="font-mono text-xs text-steel-gray">Median ROI Timeline</div>
                </div>
                <div className="text-center">
                  <div className="font-mono text-2xl font-bold text-market-amber">34%</div>
                  <div className="font-mono text-xs text-steel-gray">Success Rate</div>
                </div>
              </div>
            </div>

            {/* Action Required Box */}
            <div className="bg-authority-navy text-paper-white p-8 relative mb-8">
              <div className="absolute top-0 left-0 right-0 h-2 bg-signal-red"></div>
              <div className="font-mono text-sm text-market-amber mb-4 uppercase tracking-wider">
                Action Required • 90-Day Window
              </div>
              <div className="font-mono text-base space-y-2">
                <div>• Review Q3 software budgets by July 15</div>
                <div>• Assess vendor consolidation opportunities</div>
                <div>• Prepare board-level AI spending justification</div>
                <div>• Model 12-month ROI scenarios for top 3 tools</div>
                <div>• Schedule CFO briefing on enterprise AI strategy</div>
              </div>
            </div>

            {/* Secondary Stories */}
            <div className="space-y-6">
              <div className="border-l-4 border-l-market-amber pl-6">
                <div className="flex items-center gap-3 mb-2">
                  <SignalBars strength={3} />
                  <span className="font-mono text-xs text-steel-gray">MEDIUM CONFIDENCE</span>
                </div>
                <div className="font-headline text-lg font-semibold text-ink-black mb-2">
                  Microsoft Copilot Enterprise Adoption Hits 60% Among F500 Finance Teams
                </div>
                <div className="font-body text-steel-gray text-sm">
                  Internal surveys reveal productivity gains averaging 23% for financial analysis tasks, but
                  implementation costs exceed initial projections by 31%.
                </div>
              </div>

              <div className="border-l-4 border-l-noise-gray pl-6">
                <div className="flex items-center gap-3 mb-2">
                  <SignalBars strength={2} />
                  <span className="font-mono text-xs text-steel-gray">MONITORING</span>
                </div>
                <div className="font-headline text-lg font-semibold text-ink-black mb-2">
                  Anthropic Claude 3.5 Shows Promise for Financial Document Analysis
                </div>
                <div className="font-body text-steel-gray text-sm">
                  Early testing suggests 15% improvement in contract review accuracy, but enterprise pricing remains
                  unclear. Watching for Q4 announcements.
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-shadow-gray pt-6 mt-8">
              <div className="flex justify-between items-center">
                <div className="font-mono text-xs text-steel-gray">
                  AI Finance Weekly • Signal Detection Intelligence Platform
                </div>
                <div className="font-mono text-xs text-steel-gray">aifinanceweekly.org • aifw.fm • jtbd.finance</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Template Specifications */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Template Specifications</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
            <h3 className="font-headline text-xl font-semibold mb-4">Layout Requirements</h3>
            <ul className="font-mono text-sm text-steel-gray space-y-2">
              <li>Email Width: 600px maximum</li>
              <li>Content Padding: 40px left/right, 32px top/bottom</li>
              <li>Section Spacing: 32px between major sections</li>
              <li>Signal Header: Always precedes lead story</li>
              <li>Action Boxes: Navy background with red accent bar</li>
              <li>Sidebar Width: 200px for data intelligence boxes</li>
              <li>Footer Height: 60px minimum with platform links</li>
            </ul>
          </div>

          <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
            <h3 className="font-headline text-xl font-semibold mb-4">Content Hierarchy</h3>
            <ul className="font-mono text-sm text-steel-gray space-y-2">
              <li>1. Masthead with signal wave element</li>
              <li>2. Signal strength indicator with confidence</li>
              <li>3. Lead story (high signal content only)</li>
              <li>4. Financial impact metrics box</li>
              <li>5. Action required box (when applicable)</li>
              <li>6. Secondary stories with signal ratings</li>
              <li>7. Platform footer with contact information</li>
            </ul>
          </div>
        </div>

        <div className="bg-newsprint-cream border border-shadow-gray p-8">
          <h3 className="font-headline text-xl font-semibold mb-4">Email Client Compatibility</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-body font-medium mb-3">Desktop Clients</h4>
              <ul className="text-sm text-steel-gray space-y-1">
                <li>Outlook 2016+ (Windows/Mac)</li>
                <li>Apple Mail</li>
                <li>Thunderbird</li>
                <li>Windows Mail</li>
              </ul>
            </div>
            <div>
              <h4 className="font-body font-medium mb-3">Webmail</h4>
              <ul className="text-sm text-steel-gray space-y-1">
                <li>Gmail (all versions)</li>
                <li>Outlook.com</li>
                <li>Yahoo Mail</li>
                <li>AOL Mail</li>
              </ul>
            </div>
            <div>
              <h4 className="font-body font-medium mb-3">Mobile</h4>
              <ul className="text-sm text-steel-gray space-y-1">
                <li>iOS Mail (iPhone/iPad)</li>
                <li>Gmail Mobile App</li>
                <li>Outlook Mobile</li>
                <li>Samsung Email</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Signal Detection System */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Signal Detection System</h2>

        <div className="space-y-8">
          <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
            <h3 className="font-headline text-xl font-semibold mb-6">Confidence Level Indicators</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-6 p-4 bg-data-gray">
                <SignalBars strength={5} />
                <div className="font-mono text-sm font-semibold">HIGH (90-100%)</div>
                <div className="text-sm text-steel-gray">
                  Validated across multiple sources, immediate action recommended
                </div>
              </div>
              <div className="flex items-center gap-6 p-4 bg-data-gray">
                <SignalBars strength={4} />
                <div className="font-mono text-sm font-semibold">STRONG (75-89%)</div>
                <div className="text-sm text-steel-gray">
                  Strong evidence, prepare for implementation within 90 days
                </div>
              </div>
              <div className="flex items-center gap-6 p-4 bg-data-gray">
                <SignalBars strength={3} />
                <div className="font-mono text-sm font-semibold">MEDIUM (50-74%)</div>
                <div className="text-sm text-steel-gray">
                  Emerging trend, monitor closely and prepare contingency plans
                </div>
              </div>
              <div className="flex items-center gap-6 p-4 bg-data-gray">
                <SignalBars strength={2} />
                <div className="font-mono text-sm font-semibold">WEAK (25-49%)</div>
                <div className="text-sm text-steel-gray">
                  Early indicators, track developments but no immediate action
                </div>
              </div>
              <div className="flex items-center gap-6 p-4 bg-data-gray">
                <SignalBars strength={1} />
                <div className="font-mono text-sm font-semibold">LOW (0-24%)</div>
                <div className="text-sm text-steel-gray">Speculative, requires significant additional validation</div>
              </div>
            </div>
          </div>

          <div className="bg-terminal-black text-paper-white p-8 border-l-4 border-l-signal-red">
            <h3 className="font-headline text-xl font-semibold mb-4 text-paper-white">Editorial Litmus Test</h3>
            <div className="font-mono text-sm space-y-2">
              <div>→ Does this change how finance teams operate this quarter?</div>
              <div>→ Can a CFO take specific action within 90 days?</div>
              <div>→ Is there measurable financial impact ($10K+ annually)?</div>
              <div>→ Have we validated this across 3+ independent sources?</div>
              <div>→ Does this pass the "board presentation test"?</div>
            </div>
            <div className="mt-4 text-market-amber font-mono text-xs">
              All content must pass 4/5 criteria to qualify for newsletter inclusion.
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
