"use client"

import { FilterSeal } from "@/components/filter-seal"
import { SignalBars } from "@/components/signal-bars"
import { SignalWave } from "@/components/signal-wave"
import { useState, useEffect } from "react"

export default function ArticlePage() {
  const [readingProgress, setReadingProgress] = useState(0)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const updateReadingProgress = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = (scrollTop / docHeight) * 100
      setReadingProgress(progress)
      setIsScrolled(scrollTop > 100)
    }

    window.addEventListener('scroll', updateReadingProgress)
    return () => window.removeEventListener('scroll', updateReadingProgress)
  }, [])

  return (
    <div className="min-h-screen bg-paper-white">
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-shadow-gray z-50">
        <div 
          className="h-full bg-signal-red transition-all duration-150"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      {/* Sticky Header */}
      <header className={`sticky top-0 bg-paper-white border-b border-shadow-gray z-40 transition-all duration-200 ${isScrolled ? 'shadow-sm' : ''}`}>
        <div className="container-custom py-3">
          <div className="flex items-center justify-between">
            <a href="/site" className="font-body text-2xl font-bold text-ink-black">
              A<span className="text-signal-red">i</span>FW
            </a>
            <div className="flex items-center gap-6">
              <button className="font-body text-sm text-steel-gray hover:text-ink-black">Share</button>
              <button className="font-body text-sm text-steel-gray hover:text-ink-black">Save</button>
              <button className="bg-signal-red text-paper-white px-4 py-2 font-body text-sm font-semibold">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Article Container */}
      <article className="max-w-4xl mx-auto px-6 py-8">
        
        {/* Article Header */}
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <FilterSeal size="medium" signalStrength="HIGH" />
            <span className="bg-signal-red text-paper-white px-3 py-1 font-mono text-xs font-bold">
              BREAKING • ACTION REQUIRED
            </span>
            <span className="font-mono text-xs text-steel-gray">March 15, 2024 • 8 min read</span>
          </div>

          <h1 className="font-display text-5xl font-bold text-ink-black leading-tight mb-6">
            CFOs Brace for AI Budget Wars as Q2 Spending Surges 47%
          </h1>

          <p className="font-headline text-2xl text-steel-gray leading-relaxed mb-6">
            Enterprise AI spending accelerates beyond planned budgets as finance leaders face mounting pressure to demonstrate ROI while competitors advance automation initiatives.
          </p>

          <div className="flex items-center justify-between border-t border-b border-shadow-gray py-4 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-steel-gray rounded-full"></div>
              <div>
                <div className="font-body text-sm font-semibold text-ink-black">Sarah Chen</div>
                <div className="font-body text-xs text-steel-gray">Senior Finance Intelligence Analyst</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <SignalBars strength={5} />
              <span className="font-mono text-sm text-steel-gray">HIGH CONFIDENCE</span>
            </div>
          </div>
        </header>

        {/* FILTER Analysis Box */}
        <div className="bg-shadow-gray border-l-4 border-l-signal-red p-6 mb-8">
          <div className="font-mono text-sm text-signal-red mb-4 font-bold">🔍 FILTER ANALYSIS • HIGH CONFIDENCE</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="font-mono text-3xl font-bold text-signal-red mb-2">47%</div>
              <div className="font-body text-sm text-steel-gray">Budget increase Q2 vs Q1</div>
            </div>
            <div className="text-center">
              <div className="font-mono text-3xl font-bold text-signal-red mb-2">147</div>
              <div className="font-body text-sm text-steel-gray">Avg implementation days</div>
            </div>
            <div className="text-center">
              <div className="font-mono text-3xl font-bold text-signal-red mb-2">34%</div>
              <div className="font-body text-sm text-steel-gray">Report clear ROI metrics</div>
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none">
          <p className="font-body text-lg text-ink-black leading-relaxed mb-6">
            Finance leaders across Fortune 500 companies are facing unprecedented pressure to allocate AI budgets while demonstrating clear ROI. Our analysis of 200+ CFO decisions reveals three critical patterns that separate successful implementations from expensive failures.
          </p>

          <p className="font-body text-lg text-ink-black leading-relaxed mb-6">
            The surge in Q2 spending represents a fundamental shift in corporate AI strategy, driven by competitive pressure and the recognition that delayed adoption carries greater risk than early investment. However, the data reveals a troubling disconnect between spending velocity and outcome measurement.
          </p>

          <h2 className="font-headline text-3xl font-bold text-ink-black mb-4 mt-8">The Budget Allocation Crisis</h2>

          <p className="font-body text-lg text-ink-black leading-relaxed mb-6">
            CFOs are being asked to approve AI initiatives at unprecedented speed, often without the traditional ROI frameworks that govern other technology investments. This creates a perfect storm of financial risk and operational uncertainty.
          </p>

          <div className="bg-paper-white border-l-4 border-l-market-amber pl-6 py-4 mb-8">
            <h3 className="font-headline text-xl font-semibold text-ink-black mb-3">Key Implementation Patterns</h3>
            <ul className="font-body text-lg text-ink-black space-y-3">
              <li>• Teams with dedicated AI budget allocations show 3x higher success rates</li>
              <li>• ROI measurement frameworks established before implementation prevent scope creep</li>
              <li>• Pilot programs with 90-day evaluation cycles reduce long-term risk exposure</li>
              <li>• Cross-functional governance committees improve decision quality by 67%</li>
            </ul>
          </div>

          <p className="font-body text-lg text-ink-black leading-relaxed mb-6">
            The most successful organizations treat AI budgeting as a strategic capability rather than a tactical expense. They've developed frameworks for evaluating AI investments that balance innovation potential with financial discipline.
          </p>

          <h2 className="font-headline text-3xl font-bold text-ink-black mb-4 mt-8">The ROI Measurement Challenge</h2>

          <p className="font-body text-lg text-ink-black leading-relaxed mb-6">
            Traditional ROI calculations fail to capture the full value proposition of AI investments. Finance teams need new metrics that account for competitive positioning, risk mitigation, and operational flexibility.
          </p>

          <div className="bg-terminal-black text-paper-white p-6 mb-8">
            <div className="font-mono text-sm text-market-amber mb-3">IMPLEMENTATION FRAMEWORK</div>
            <div className="font-mono text-sm leading-relaxed">
              Phase 1: Establish baseline metrics (30 days)<br/>
              Phase 2: Pilot implementation (90 days)<br/>
              Phase 3: Scale assessment (180 days)<br/>
              Phase 4: Full deployment decision
            </div>
          </div>

          <p className="font-body text-lg text-ink-black leading-relaxed mb-6">
            Organizations that establish clear measurement frameworks before implementation are 4x more likely to achieve their stated ROI targets within the first 18 months.
          </p>

          <h2 className="font-headline text-3xl font-bold text-ink-black mb-4 mt-8">Competitive Pressure Dynamics</h2>

          <p className="font-body text-lg text-ink-black leading-relaxed mb-6">
            The fear of competitive disadvantage is driving many organizations to accelerate AI adoption beyond their operational readiness. This creates systemic risk that extends beyond individual companies to entire market sectors.
          </p>

          <p className="font-body text-lg text-ink-black leading-relaxed mb-6">
            Our research indicates that companies making AI investments primarily to match competitor capabilities show 23% lower success rates than those with internally-driven business cases.
          </p>

          <div className="bg-shadow-gray p-6 mb-8">
            <h3 className="font-headline text-xl font-semibold text-ink-black mb-4">Executive Summary</h3>
            <p className="font-body text-base text-ink-black leading-relaxed">
              The Q2 AI spending surge represents both opportunity and risk for finance organizations. Success requires balancing competitive urgency with financial discipline, implementing robust measurement frameworks, and maintaining focus on business outcomes rather than technology capabilities.
            </p>
          </div>
        </div>

        {/* Article Footer */}
        <footer className="border-t border-shadow-gray pt-8 mt-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <span className="font-body text-sm text-steel-gray">Share this analysis:</span>
              <button className="text-steel-gray hover:text-ink-black">LinkedIn</button>
              <button className="text-steel-gray hover:text-ink-black">Twitter</button>
              <button className="text-steel-gray hover:text-ink-black">Email</button>
            </div>
            <div className="flex items-center gap-2">
              <SignalBars strength={5} />
              <span className="font-mono text-sm text-steel-gray">Based on 200+ enterprise interviews</span>
            </div>
          </div>

          <div className="bg-signal-red text-paper-white p-6 text-center">
            <h3 className="font-headline text-xl font-bold mb-3">Get Weekly Intelligence</h3>
            <p className="font-body text-sm mb-4">
              Join 12,000+ finance leaders who rely on our FILTER framework for AI investment decisions.
            </p>
            <button className="bg-paper-white text-signal-red px-6 py-2 font-body font-semibold">
              Subscribe Free
            </button>
          </div>
        </footer>
      </article>

      {/* Related Articles */}
      <section className="bg-shadow-gray py-12">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="font-headline text-2xl font-bold text-ink-black mb-8 text-center">Related Intelligence</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <article className="bg-paper-white p-6">
              <div className="flex items-center gap-2 mb-3">
                <FilterSeal size="small" signalStrength="MED" />
                <span className="bg-market-amber text-ink-black px-2 py-1 text-xs font-bold">MONITORING</span>
              </div>
              <h3 className="font-headline text-lg font-semibold text-ink-black mb-3">
                Treasury Teams Pause AI Rollouts After Compliance Review
              </h3>
              <p className="font-body text-sm text-steel-gray">
                Three major banks halt automation projects as regulators flag approval workflow gaps.
              </p>
            </article>

            <article className="bg-paper-white p-6">
              <div className="flex items-center gap-2 mb-3">
                <FilterSeal size="small" signalStrength="HIGH" />
                <span className="bg-signal-green text-paper-white px-2 py-1 text-xs font-bold">CONFIRMED</span>
              </div>
              <h3 className="font-headline text-lg font-semibold text-ink-black mb-3">
                SAP Launches Direct ERP AI Integration
              </h3>
              <p className="font-body text-sm text-steel-gray">
                Eliminates manual data exports for forecasting and reporting workflows.
              </p>
            </article>

            <article className="bg-paper-white p-6">
              <div className="flex items-center gap-2 mb-3">
                <FilterSeal size="small" signalStrength="HIGH" />
                <span className="bg-signal-red text-paper-white px-2 py-1 text-xs font-bold">BREAKING</span>
              </div>
              <h3 className="font-headline text-lg font-semibold text-ink-black mb-3">
                Microsoft Copilot Enterprise Pricing Changes
              </h3>
              <p className="font-body text-sm text-steel-gray">
                New tier structure affects teams with 500+ users, forcing budget decisions.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  )
}