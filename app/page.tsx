import { SignalBars } from "@/components/signal-bars"
import { SignalWave } from "@/components/signal-wave"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Hero Section */}
      <div className="mb-16">
        <h1 className="font-display font-bold text-6xl text-ink-black mb-4 leading-tight">
          AI Finance Weekly
          <br />
          Design System
        </h1>
        <SignalWave className="w-64 mb-6" />
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="font-mono text-steel-gray uppercase tracking-wider text-sm mb-2">Complete Brand Guidelines</p>
            <p className="font-headline text-2xl text-authority-navy font-semibold">
              Signal Detection Intelligence Platform
            </p>
          </div>
          <div className="text-right font-mono text-sm text-steel-gray">
            <div>Version 7.0</div>
            <div>July 2025</div>
            <div>Professional Implementation</div>
          </div>
        </div>

        <div className="bg-authority-navy text-paper-white p-8 mb-8">
          <p className="text-lg mb-4">
            <strong>Mission:</strong> Cutting through AI hype to deliver actionable intelligence for finance
            professionals. Every development filtered through one question: does this change how finance teams operate
            this quarter?
          </p>
          <p className="text-sm opacity-90">
            <strong>Platforms:</strong> Newsletter (aifinanceweekly.org) • Podcast (aifw.fm) • Resources (jtbd.finance)
          </p>
        </div>
      </div>

      {/* Complete Table of Contents */}
      <div className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8 text-center">
          Complete Brand Guidelines
        </h2>
        <div className="bg-newsprint-cream border border-shadow-gray p-8">
          <h3 className="text-center mb-8 text-authority-navy font-headline text-xl font-semibold">
            Table of Contents
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-paper-white border border-shadow-gray p-6">
              <div className="font-headline font-semibold text-authority-navy mb-4">01. Brand Foundation</div>
              <ul className="space-y-2 text-sm text-steel-gray">
                <li>Brand Strategy & Positioning</li>
                <li>Mission & Values</li>
                <li>Target Audience</li>
                <li>Brand Personality</li>
                <li>Competitive Landscape</li>
              </ul>
            </div>

            <div className="bg-paper-white border border-shadow-gray p-6">
              <div className="font-headline font-semibold text-authority-navy mb-4">02. Visual Identity</div>
              <ul className="space-y-2 text-sm text-steel-gray">
                <li>Logo System & Variations</li>
                <li>Signal Detection Elements</li>
                <li>Color Authority System</li>
                <li>Typography Hierarchy</li>
                <li>Grid & Layout Systems</li>
              </ul>
            </div>

            <div className="bg-paper-white border border-shadow-gray p-6">
              <div className="font-headline font-semibold text-authority-navy mb-4">03. Platform Applications</div>
              <ul className="space-y-2 text-sm text-steel-gray">
                <li>Newsletter Design System</li>
                <li>Podcast Visual Identity</li>
                <li>JTBD Framework Templates</li>
                <li>Social Media Guidelines</li>
                <li>Website & Digital</li>
              </ul>
            </div>

            <div className="bg-paper-white border border-shadow-gray p-6">
              <div className="font-headline font-semibold text-authority-navy mb-4">04. Content Standards</div>
              <ul className="space-y-2 text-sm text-steel-gray">
                <li>Editorial Voice & Tone</li>
                <li>Photography & Imagery</li>
                <li>Data Visualization</li>
                <li>Motion Graphics</li>
                <li>Content Templates</li>
              </ul>
            </div>

            <div className="bg-paper-white border border-shadow-gray p-6">
              <div className="font-headline font-semibold text-authority-navy mb-4">05. Technical Specifications</div>
              <ul className="space-y-2 text-sm text-steel-gray">
                <li>File Formats & Sizes</li>
                <li>Print Production</li>
                <li>Digital Requirements</li>
                <li>Accessibility Standards</li>
                <li>Quality Control</li>
              </ul>
            </div>

            <div className="bg-paper-white border border-shadow-gray p-6">
              <div className="font-headline font-semibold text-authority-navy mb-4">06. Implementation</div>
              <ul className="space-y-2 text-sm text-steel-gray">
                <li>Asset Management</li>
                <li>Vendor Guidelines</li>
                <li>Approval Processes</li>
                <li>Rollout Strategy</li>
                <li>Brand Governance</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Grid - Consolidated Menu */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        <Link href="/foundations" className="group">
          <div className="bg-newsprint-cream border border-shadow-gray p-8 hover:border-signal-red transition-colors">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline text-xl font-semibold text-authority-navy">Foundations</h3>
              <SignalBars strength={5} />
            </div>
            <ul className="space-y-2 text-steel-gray">
              <li>Brand Strategy & Positioning</li>
              <li>Color Authority System</li>
              <li>Typography Hierarchy</li>
              <li>Logo System & Variations</li>
              <li>Signal Detection Elements</li>
            </ul>
          </div>
        </Link>

        <Link href="/components" className="group">
          <div className="bg-newsprint-cream border border-shadow-gray p-8 hover:border-signal-red transition-colors">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline text-xl font-semibold text-authority-navy">Components</h3>
              <SignalBars strength={4} />
            </div>
            <ul className="space-y-2 text-steel-gray">
              <li>Signal Strength Indicators</li>
              <li>Intelligence Badges</li>
              <li>Data Visualization</li>
              <li>Editorial Elements</li>
              <li>Terminal Components</li>
            </ul>
          </div>
        </Link>

        <Link href="/platforms" className="group">
          <div className="bg-newsprint-cream border border-shadow-gray p-8 hover:border-signal-red transition-colors">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline text-xl font-semibold text-authority-navy">Platforms</h3>
              <SignalBars strength={5} />
            </div>
            <ul className="space-y-2 text-steel-gray">
              <li>Newsletter Design System</li>
              <li>Podcast Visual Identity</li>
              <li>JTBD Framework Templates</li>
              <li>Social Media Guidelines</li>
              <li>Website & Digital</li>
            </ul>
          </div>
        </Link>

        <Link href="/content-standards" className="group">
          <div className="bg-newsprint-cream border border-shadow-gray p-8 hover:border-signal-red transition-colors">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline text-xl font-semibold text-authority-navy">Standards</h3>
              <SignalBars strength={4} />
            </div>
            <ul className="space-y-2 text-steel-gray">
              <li>Editorial Voice & Tone</li>
              <li>Data Visualization Standards</li>
              <li>Photography Guidelines</li>
              <li>Content Templates</li>
              <li>Quality Control</li>
            </ul>
          </div>
        </Link>

        <Link href="/implementation" className="group">
          <div className="bg-newsprint-cream border border-shadow-gray p-8 hover:border-signal-red transition-colors">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline text-xl font-semibold text-authority-navy">Implementation</h3>
              <SignalBars strength={4} />
            </div>
            <ul className="space-y-2 text-steel-gray">
              <li>Asset Management</li>
              <li>Vendor Guidelines</li>
              <li>Approval Processes</li>
              <li>Rollout Strategy</li>
              <li>Brand Governance</li>
            </ul>
          </div>
        </Link>
      </div>

      {/* Quick Reference */}
      <div className="bg-terminal-black text-paper-white p-8 text-center">
        <h2 className="font-headline text-2xl font-semibold mb-4">Brand Guidelines v7.0 Complete</h2>
        <SignalWave className="w-48 mx-auto mb-4" />
        <p className="text-lg mb-2">Signal Detection Intelligence Platform</p>
        <p className="opacity-80">
          Professional implementation guidelines for world-class brand execution across all platforms and applications.
        </p>
        <div className="mt-6 font-mono text-sm opacity-70">
          Newsletter • Podcast • Resources
          <br />
          aifinanceweekly.org • aifw.fm • jtbd.finance
        </div>
      </div>
    </div>
  )
}
