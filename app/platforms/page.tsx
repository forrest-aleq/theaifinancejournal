import { SignalBars } from "@/components/signal-bars"
import { SignalWave } from "@/components/signal-wave"
import Link from "next/link"

export default function PlatformsPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-16">
        <h1 className="font-display font-bold text-5xl text-ink-black mb-4">Platform Applications</h1>
        <SignalWave className="w-64 mb-6" />
        <p className="text-xl text-steel-gray max-w-3xl">
          Comprehensive guidelines for implementing the AI Finance Weekly brand across all platforms and touchpoints.
        </p>
      </div>

      {/* Platform Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        <Link href="/platforms/newsletter" className="group">
          <div className="bg-newsprint-cream border border-shadow-gray p-8 hover:border-signal-red transition-colors h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline text-xl font-semibold text-authority-navy">Newsletter</h3>
              <SignalBars strength={5} />
            </div>
            <p className="text-steel-gray mb-4">aifinanceweekly.org</p>
            <ul className="space-y-2 text-steel-gray text-sm">
              <li>Intelligence briefing layout</li>
              <li>Signal detection headers</li>
              <li>Action required boxes</li>
              <li>Editorial masthead system</li>
              <li>Email specifications</li>
            </ul>
          </div>
        </Link>

        <Link href="/platforms/podcast" className="group">
          <div className="bg-newsprint-cream border border-shadow-gray p-8 hover:border-signal-red transition-colors h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline text-xl font-semibold text-authority-navy">Podcast</h3>
              <SignalBars strength={4} />
            </div>
            <p className="text-steel-gray mb-4">aifw.fm</p>
            <ul className="space-y-2 text-steel-gray text-sm">
              <li>Cover art system</li>
              <li>Audio waveform branding</li>
              <li>Episode template variants</li>
              <li>Dark intelligence aesthetic</li>
              <li>5-10 minute format</li>
            </ul>
          </div>
        </Link>

        <Link href="/platforms/jtbd" className="group">
          <div className="bg-newsprint-cream border border-shadow-gray p-8 hover:border-signal-red transition-colors h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline text-xl font-semibold text-authority-navy">JTBD Framework</h3>
              <SignalBars strength={5} />
            </div>
            <p className="text-steel-gray mb-4">jtbd.finance</p>
            <ul className="space-y-2 text-steel-gray text-sm">
              <li>AI tool evaluation framework</li>
              <li>ROI calculation templates</li>
              <li>Implementation confidence</li>
              <li>Financial impact visualization</li>
              <li>Decision support system</li>
            </ul>
          </div>
        </Link>

        <Link href="/platforms/social-media" className="group">
          <div className="bg-newsprint-cream border border-shadow-gray p-8 hover:border-signal-red transition-colors h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline text-xl font-semibold text-authority-navy">Social Media</h3>
              <SignalBars strength={5} />
            </div>
            <p className="text-steel-gray mb-4">Complete Strategy</p>
            <ul className="space-y-2 text-steel-gray text-sm">
              <li>Platform strategy & positioning</li>
              <li>Content templates & examples</li>
              <li>Performance metrics & KPIs</li>
              <li>Crisis communication protocols</li>
              <li>Asset management & tools</li>
            </ul>
          </div>
        </Link>
      </div>

      {/* Newsletter Design System */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">
          Newsletter Design System (aifinanceweekly.org)
        </h2>

        <div className="bg-data-gray p-8 border border-grid-gray mb-8">
          <h4 className="font-body font-semibold mb-6">Newsletter Intelligence Briefing Layout</h4>
          <div className="bg-newsprint-cream p-8 border border-shadow-gray">
            {/* Masthead */}
            <div className="text-center border-b-4 border-ink-black pb-6 mb-6 relative">
              <div className="font-display text-4xl font-extrabold text-ink-black mb-2">AI Finance Weekly</div>
              <div className="font-mono text-xs text-steel-gray uppercase tracking-wider">Intelligence Platform</div>
              <div className="font-body text-sm text-steel-gray mt-3">Wednesday, July 2, 2025 • Issue No. 127</div>
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1 w-48 h-1 bg-signal-red"></div>
            </div>

            {/* Signal Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="inline-block bg-authority-navy text-paper-white px-3 py-1 font-mono text-xs relative">
                HIGH SIGNAL DETECTED
                <div className="absolute left-0 top-1/2 transform -translate-x-full -translate-y-1/2 w-0 h-0 border-t-[6px] border-b-[6px] border-r-[6px] border-transparent border-r-authority-navy"></div>
              </div>
              <SignalBars strength={5} />
            </div>

            {/* Lead Story */}
            <div className="mb-6">
              <div className="font-headline text-2xl font-semibold text-ink-black leading-tight mb-3">
                OpenAI Enterprise Push Triggers Emergency CFO Budget Reviews
              </div>
              <div className="font-body text-lg text-steel-gray mb-3">
                New enterprise pricing structure forces finance teams to choose between vendor consolidation and
                specialized tools as Q3 software budgets face unprecedented pressure.
              </div>
              <div className="font-body text-sm text-steel-gray uppercase tracking-wide">
                Intelligence Analysis • AIFW Research Team
              </div>
            </div>

            {/* Action Box */}
            <div className="bg-authority-navy text-paper-white p-6 relative">
              <div className="absolute top-0 left-0 right-0 h-1 bg-signal-red"></div>
              <div className="font-mono text-xs text-market-amber mb-3 uppercase">Action Required • 90-Day Window</div>
              <div className="font-mono text-sm space-y-1">
                <div>• Review Q3 software budgets by July 15</div>
                <div>• Assess vendor consolidation opportunities</div>
                <div>• Prepare board-level AI spending justification</div>
                <div>• Model 12-month ROI scenarios</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
          <h4 className="font-body font-semibold mb-6">Newsletter Template Specifications</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h5 className="font-body font-medium mb-4">Layout Specifications</h5>
              <ul className="font-mono text-sm text-steel-gray space-y-2">
                <li>Email Width: 600px maximum</li>
                <li>Content Padding: 40px left/right</li>
                <li>Section Spacing: 32px between sections</li>
                <li>Signal Header: Always before lead story</li>
                <li>Action Boxes: Dark navy with red accent</li>
                <li>Sidebar Width: 200px for data boxes</li>
              </ul>
            </div>

            <div>
              <h5 className="font-body font-medium mb-4">Content Hierarchy</h5>
              <ul className="font-mono text-sm text-steel-gray space-y-2">
                <li>1. Masthead with signal element</li>
                <li>2. Signal strength indicator</li>
                <li>3. Lead story (high signal content)</li>
                <li>4. Action required box (if applicable)</li>
                <li>5. Secondary stories with ratings</li>
                <li>6. Data intelligence sidebar</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Podcast Visual Identity */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">
          Podcast Visual Identity (aifw.fm)
        </h2>

        <div className="bg-data-gray p-8 border border-grid-gray mb-8">
          <h4 className="font-body font-semibold mb-6">Podcast Cover Art System</h4>
          <div className="flex justify-center mb-8">
            <div className="w-80 h-80 bg-gradient-to-br from-authority-navy to-terminal-black text-paper-white flex flex-col justify-center items-center text-center relative">
              {/* Waveform at top */}
              <div className="absolute top-5 left-5 right-5 h-10 bg-gradient-to-r from-signal-red via-transparent to-signal-red opacity-80"></div>

              {/* Logo */}
              <div className="font-body text-5xl font-bold mb-2">
                A<span className="text-signal-red">i</span>FW
              </div>
              <div className="font-mono text-sm opacity-80 mb-4">AI FINANCE WEEKLY</div>

              {/* Episode indicator */}
              <div className="absolute bottom-5 font-mono text-xs opacity-60">AIFW.FM</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h5 className="font-body font-medium mb-4">Podcast Brand Elements</h5>
              <ul className="space-y-2 text-steel-gray">
                <li>
                  <strong>Audio waveform header:</strong> Shows signal detection in progress
                </li>
                <li>
                  <strong>AIFW.fm domain:</strong> Clear audio platform identity
                </li>
                <li>
                  <strong>Dark intelligence aesthetic:</strong> Professional audio branding
                </li>
                <li>
                  <strong>5-10 minute format:</strong> Quick intelligence briefings
                </li>
                <li>
                  <strong>Episode signal ratings:</strong> Visual confidence indicators
                </li>
              </ul>
            </div>

            <div>
              <h5 className="font-body font-medium mb-4">Episode Template Variants</h5>
              <ul className="space-y-2 text-steel-gray">
                <li>
                  <strong>Weekly Briefing:</strong> Standard AIFW cover
                </li>
                <li>
                  <strong>Breaking Analysis:</strong> Red accent waveform
                </li>
                <li>
                  <strong>Deep Dive:</strong> Extended waveform pattern
                </li>
                <li>
                  <strong>Guest Episode:</strong> Dual-color waveform
                </li>
                <li>
                  <strong>Special Report:</strong> Amber accent variation
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* JTBD Framework */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">
          JTBD Framework Templates (jtbd.finance)
        </h2>

        <div className="bg-data-white border border-grid-gray p-8 shadow-sm mb-8">
          <h4 className="font-body font-semibold mb-6">Jobs-to-be-Done Framework Visualization</h4>
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-grid-gray">
            <div className="font-headline font-semibold text-terminal-black">AI Tool Evaluation Framework</div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-steel-gray">CONFIDENCE:</span>
              <SignalBars strength={4} />
              <span className="font-mono text-xs text-steel-gray">HIGH</span>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-4 items-center">
            <div className="bg-data-gray border border-grid-gray p-6 text-center">
              <div className="font-mono text-xs uppercase text-steel-gray mb-2">Job to be Done</div>
              <div className="font-body font-medium text-terminal-black">Automate monthly financial reporting</div>
            </div>
            <div className="text-2xl text-steel-gray text-center">→</div>
            <div className="bg-signal-red/5 border-2 border-signal-red p-6 text-center">
              <div className="font-mono text-xs uppercase text-steel-gray mb-2">AI Solution</div>
              <div className="font-body font-medium text-terminal-black">GPT-4 + Financial APIs</div>
            </div>
            <div className="text-2xl text-steel-gray text-center">→</div>
            <div className="bg-data-gray border border-grid-gray p-6 text-center">
              <div className="font-mono text-xs uppercase text-steel-gray mb-2">Financial Impact</div>
              <div className="font-body font-medium text-terminal-black">
                40 hours saved/month
                <br />
                $15K value creation
              </div>
            </div>
          </div>

          <div className="bg-terminal-black text-paper-white p-6 border-l-4 border-l-market-amber mt-8">
            <div className="text-market-amber font-semibold mb-2 font-mono">SIGNAL ANALYSIS</div>
            <div className="text-sm">
              High-confidence use case with measurable ROI and proven implementations across 50+ finance teams.
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Overview */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Social Media Strategy</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
            <h4 className="font-body font-semibold mb-4">Platform Overview</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-data-gray">
                <div className="w-12 h-12 bg-authority-navy text-paper-white flex items-center justify-center font-body font-bold text-sm">
                  in
                </div>
                <div>
                  <div className="font-body font-semibold text-ink-black">LinkedIn</div>
                  <div className="text-sm text-steel-gray">Primary platform • Thought leadership</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-data-gray">
                <div className="w-12 h-12 bg-terminal-black text-paper-white flex items-center justify-center font-display font-bold text-sm">
                  𝕏
                </div>
                <div>
                  <div className="font-body font-semibold text-ink-black">X (Twitter)</div>
                  <div className="text-sm text-steel-gray">Real-time intelligence • Breaking news</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-data-gray">
                <div className="w-12 h-12 bg-signal-red text-paper-white flex items-center justify-center font-bold text-sm">
                  ▶
                </div>
                <div>
                  <div className="font-body font-semibold text-ink-black">YouTube</div>
                  <div className="text-sm text-steel-gray">Long-form content • Deep analysis</div>
                </div>
              </div>
            </div>

            <Link
              href="/platforms/social-media"
              className="inline-block mt-6 bg-authority-navy text-paper-white px-6 py-3 font-body font-medium hover:bg-terminal-black transition-colors"
            >
              View Complete Social Media Guidelines →
            </Link>
          </div>

          <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
            <h4 className="font-body font-semibold mb-4">Key Performance Targets</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-data-gray">
                <div className="font-display text-2xl font-bold text-signal-red">25K</div>
                <div className="text-sm text-steel-gray">LinkedIn Followers</div>
              </div>
              <div className="text-center p-4 bg-data-gray">
                <div className="font-display text-2xl font-bold text-signal-red">4.5%</div>
                <div className="text-sm text-steel-gray">Engagement Rate</div>
              </div>
              <div className="text-center p-4 bg-data-gray">
                <div className="font-display text-2xl font-bold text-signal-red">15%</div>
                <div className="text-sm text-steel-gray">Click-through Rate</div>
              </div>
              <div className="text-center p-4 bg-data-gray">
                <div className="font-display text-2xl font-bold text-signal-red">85%</div>
                <div className="text-sm text-steel-gray">Audience Quality</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
