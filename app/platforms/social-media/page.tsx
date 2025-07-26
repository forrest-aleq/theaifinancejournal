import { SignalBars } from "@/components/signal-bars"
import { SignalWave } from "@/components/signal-wave"
import { FilterSeal } from "@/components/filter-seal"
import Link from "next/link"

export default function SocialMediaPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-16">
        <div className="mb-4">
          <Link href="/platforms" className="text-steel-gray hover:text-ink-black font-body text-sm">
            ← Back to Platforms
          </Link>
        </div>
        <h1 className="font-display font-bold text-5xl text-ink-black mb-4">Social Media Guidelines</h1>
        <SignalWave className="w-64 mb-6" />
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="font-mono text-steel-gray uppercase tracking-wider text-sm mb-2">
              Complete Platform Strategy & Templates
            </p>
            <p className="font-headline text-2xl text-authority-navy font-semibold">
              Building the Definitive AI Finance Intelligence Community
            </p>
          </div>
          <div className="text-right font-mono text-sm text-steel-gray">
            <div>Version 8.0</div>
            <div>July 2025</div>
            <div>Social Media Executive</div>
          </div>
        </div>

        <div className="bg-terminal-black text-paper-white p-8">
          <div className="font-mono text-xs text-market-amber mb-3 uppercase">Social Media Mission</div>
          <div className="space-y-2 text-sm">
            <div>→ Establish AI Finance Weekly as the definitive voice for AI intelligence in finance</div>
            <div>→ Build community of 25,000+ engaged finance professionals</div>
            <div>→ Drive newsletter subscriptions and podcast downloads</div>
            <div>→ Position thought leadership through signal detection expertise</div>
            <div>→ Generate qualified leads for enterprise consulting opportunities</div>
          </div>
        </div>
      </div>

      {/* Platform Strategy Overview */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">
          Platform Strategy & Positioning
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-data-white border border-grid-gray p-6 shadow-sm border-l-4 border-l-authority-navy">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-authority-navy text-paper-white flex items-center justify-center font-body font-bold">
                in
              </div>
              <div>
                <h4 className="font-body font-semibold text-authority-navy">LinkedIn</h4>
                <div className="text-xs text-steel-gray">Primary Platform</div>
              </div>
            </div>

            <h5 className="font-body font-medium mb-3">Strategy Focus</h5>
            <ul className="text-sm text-steel-gray space-y-1 mb-4">
              <li>• Thought leadership content</li>
              <li>• C-suite engagement</li>
              <li>• Professional networking</li>
              <li>• Industry insights sharing</li>
              <li>• Newsletter subscriber acquisition</li>
            </ul>

            <h5 className="font-body font-medium mb-2">Content Mix</h5>
            <div className="font-mono text-xs text-steel-gray space-y-1 mb-4">
              <div>40% - Original analysis</div>
              <div>25% - Curated insights</div>
              <div>20% - Data visualizations</div>
              <div>10% - Behind the scenes</div>
              <div>5% - Community engagement</div>
            </div>

            <h5 className="font-body font-medium mb-2">Posting Frequency</h5>
            <div className="font-mono text-xs text-authority-navy">
              Daily posts • 5-7 times/week
              <br />
              Peak times: 8-9 AM, 12-1 PM EST
            </div>
          </div>

          <div className="bg-data-white border border-grid-gray p-6 shadow-sm border-l-4 border-l-terminal-black">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-terminal-black text-paper-white flex items-center justify-center font-display font-bold">
                𝕏
              </div>
              <div>
                <h4 className="font-body font-semibold text-terminal-black">X (Twitter)</h4>
                <div className="text-xs text-steel-gray">Real-time Intelligence</div>
              </div>
            </div>

            <h5 className="font-body font-medium mb-3">Strategy Focus</h5>
            <ul className="text-sm text-steel-gray space-y-1 mb-4">
              <li>• Breaking AI developments</li>
              <li>• Real-time market analysis</li>
              <li>• Thread storytelling</li>
              <li>• Industry conversations</li>
              <li>• Signal detection alerts</li>
            </ul>

            <h5 className="font-body font-medium mb-2">Content Mix</h5>
            <div className="font-mono text-xs text-steel-gray space-y-1 mb-4">
              <div>50% - Breaking news analysis</div>
              <div>20% - Thread deep-dives</div>
              <div>15% - Market observations</div>
              <div>10% - Engagement/replies</div>
              <div>5% - Newsletter promotion</div>
            </div>

            <h5 className="font-body font-medium mb-2">Posting Frequency</h5>
            <div className="font-mono text-xs text-authority-navy">
              3-5 posts daily
              <br />
              Peak times: 9 AM, 1 PM, 6 PM EST
            </div>
          </div>

          <div className="bg-data-white border border-grid-gray p-6 shadow-sm border-l-4 border-l-signal-red">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-signal-red text-paper-white flex items-center justify-center font-bold">
                ▶
              </div>
              <div>
                <h4 className="font-body font-semibold text-signal-red">YouTube</h4>
                <div className="text-xs text-steel-gray">Long-form Content</div>
              </div>
            </div>

            <h5 className="font-body font-medium mb-3">Strategy Focus</h5>
            <ul className="text-sm text-steel-gray space-y-1 mb-4">
              <li>• Deep-dive analysis videos</li>
              <li>• CFO interview series</li>
              <li>• AI tool demonstrations</li>
              <li>• Market trend explanations</li>
              <li>• Educational frameworks</li>
            </ul>

            <h5 className="font-body font-medium mb-2">Content Mix</h5>
            <div className="font-mono text-xs text-steel-gray space-y-1 mb-4">
              <div>40% - Analysis videos (10-15 min)</div>
              <div>30% - Interview content (20-30 min)</div>
              <div>20% - Quick insights (3-5 min)</div>
              <div>10% - Behind the scenes</div>
            </div>

            <h5 className="font-body font-medium mb-2">Posting Frequency</h5>
            <div className="font-mono text-xs text-authority-navy">
              2-3 videos/week
              <br />
              Tuesday/Thursday uploads
            </div>
          </div>

          <div className="bg-data-white border border-grid-gray p-6 shadow-sm border-l-4 border-l-market-amber">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-market-amber text-ink-black flex items-center justify-center font-bold">
                📷
              </div>
              <div>
                <h4 className="font-body font-semibold text-market-amber">Instagram</h4>
                <div className="text-xs text-steel-gray">Visual Storytelling</div>
              </div>
            </div>

            <h5 className="font-body font-medium mb-3">Strategy Focus</h5>
            <ul className="text-sm text-steel-gray space-y-1 mb-4">
              <li>• Data visualization stories</li>
              <li>• Behind-the-scenes content</li>
              <li>• Chart and infographic posts</li>
              <li>• Personal brand building</li>
              <li>• Visual thought leadership</li>
            </ul>

            <h5 className="font-body font-medium mb-2">Content Mix</h5>
            <div className="font-mono text-xs text-steel-gray space-y-1 mb-4">
              <div>60% - Data visualizations</div>
              <div>20% - Stories/behind scenes</div>
              <div>15% - Carousel insights</div>
              <div>5% - Personal content</div>
            </div>

            <h5 className="font-body font-medium mb-2">Posting Frequency</h5>
            <div className="font-mono text-xs text-authority-navy">
              3-4 posts/week
              <br />
              Daily Stories
            </div>
          </div>
        </div>
      </section>

      {/* Profile Setup & Branding */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Profile Setup & Branding</h2>

        <h3 className="font-headline text-xl font-medium text-ink-black mb-6">Universal Profile Elements</h3>
        <div className="bg-newsprint-cream border border-shadow-gray p-8 mb-8">
          <div className="flex items-center gap-6 mb-6">
            <div className="w-20 h-20 bg-terminal-black text-paper-white flex items-center justify-center font-body text-xl font-bold relative">
              A<span className="text-signal-red">i</span>FW
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-signal-red"></div>
            </div>
            <div>
              <h4 className="font-body font-semibold text-ink-black text-lg">AI Finance Weekly</h4>
              <div className="text-steel-gray mb-2">@aifinanceweekly</div>
              <div className="text-authority-navy font-medium">Intelligence Platform for Finance Professionals</div>
            </div>
          </div>

          <h4 className="font-body font-semibold mb-4">Universal Bio Template</h4>
          <div className="bg-data-white border border-grid-gray p-6">
            <p className="mb-4">
              "Cutting through AI hype to deliver actionable intelligence for finance professionals. 📊 Signal, not
              noise. 🎯 CFO-tested insights."
            </p>
            <div className="font-mono text-sm text-steel-gray">
              🔗 aifinanceweekly.org
              <br />🎧 aifw.fm
              <br />📋 jtbd.finance
            </div>
          </div>
        </div>

        <h3 className="font-headline text-xl font-medium text-ink-black mb-6">
          Platform-Specific Profile Requirements
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-data-white border border-grid-gray p-8 shadow-sm border-l-4 border-l-authority-navy">
            <h4 className="font-body font-semibold mb-4">LinkedIn Profile Specs</h4>
            <div className="font-mono text-sm text-steel-gray space-y-2 mb-6">
              <div>
                <strong>Profile Image:</strong> 400×400px
              </div>
              <div>
                <strong>Cover Image:</strong> 1584×396px
              </div>
              <div>
                <strong>Company Logo:</strong> 300×300px
              </div>
              <div>
                <strong>Bio Length:</strong> 2,000 characters max
              </div>
              <div>
                <strong>Headline:</strong> 120 characters max
              </div>
            </div>

            <h4 className="font-body font-semibold mb-3">LinkedIn-Specific Bio</h4>
            <div className="bg-newsprint-cream border border-shadow-gray p-4">
              <p className="mb-3">
                <strong>AI Finance Weekly | Intelligence Platform</strong>
              </p>
              <p className="mb-3">
                Filtering AI developments through finance impact. Every story passes our litmus test: does this change
                how finance teams operate this quarter?
              </p>
              <div className="text-sm">
                📊 Weekly newsletter: 12,000+ CFOs & finance leaders
                <br />🎧 Podcast: 5-10 min intelligence briefings
                <br />📋 JTBD frameworks for AI implementation
              </div>
            </div>
          </div>

          <div className="bg-data-white border border-grid-gray p-8 shadow-sm border-l-4 border-l-terminal-black">
            <h4 className="font-body font-semibold mb-4">X (Twitter) Profile Specs</h4>
            <div className="font-mono text-sm text-steel-gray space-y-2 mb-6">
              <div>
                <strong>Profile Image:</strong> 400×400px
              </div>
              <div>
                <strong>Header Image:</strong> 1500×500px
              </div>
              <div>
                <strong>Bio Length:</strong> 160 characters max
              </div>
              <div>
                <strong>Display Name:</strong> 50 characters max
              </div>
              <div>
                <strong>Username:</strong> @aifinanceweekly
              </div>
            </div>

            <h4 className="font-body font-semibold mb-3">Twitter-Specific Bio</h4>
            <div className="bg-newsprint-cream border border-shadow-gray p-4">
              <div className="text-sm">
                📊 AI intelligence for finance professionals
                <br />🎯 Signal detection • No hype
                <br />📧 Newsletter ↓
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Templates & Examples */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Content Templates & Examples</h2>

        <h3 className="font-headline text-xl font-medium text-ink-black mb-6">LinkedIn Content Templates</h3>

        <h4 className="font-body font-semibold mb-4">Template 1: Market Analysis Post</h4>
        <div className="bg-data-white border border-grid-gray shadow-sm overflow-hidden mb-8">
          <div className="flex items-center gap-4 p-4 border-b border-shadow-gray">
            <div className="w-10 h-10 bg-terminal-black text-paper-white flex items-center justify-center font-body font-bold text-sm relative">
              A<span className="text-signal-red">i</span>FW
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-signal-red"></div>
            </div>
            <div>
              <div className="font-body font-semibold">AI Finance Weekly</div>
              <div className="text-xs text-steel-gray">Intelligence Platform • 2h</div>
            </div>
          </div>

          <div className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="inline-block bg-signal-red text-paper-white px-3 py-1 font-mono text-xs font-semibold uppercase">
                  PASSES LITMUS TEST
                </span>
                <div className="inline-flex">
                  <SignalBars strength={5} />
                </div>
              </div>
              <FilterSeal size="medium" signalStrength="HIGH" />
            </div>

            <p className="text-lg font-medium mb-4 leading-relaxed">
              <strong>
                CFO Alert: OpenAI's enterprise pricing just triggered emergency budget reviews at 67% of Fortune 500
                companies.
              </strong>
            </p>

            <p className="mb-4">Three immediate financial implications every finance team needs to address:</p>

            <div className="space-y-3 mb-4">
              <p>
                ↗️ <strong>Q3 Software Budget Pressure:</strong> $25/user/month could increase departmental AI spending
                by 40-60%
              </p>
              <p>
                🔄 <strong>Vendor Consolidation Decision:</strong> Choose between specialized tools vs. enterprise
                platform
              </p>
              <p>
                ⏰ <strong>ROI Justification Timeline:</strong> Board-level approval needed within 90 days
              </p>
            </div>

            <p className="mb-4">
              Our analysis of 200+ CFO responses reveals most are running emergency scenarios to accommodate tools that
              weren't on their radar 90 days ago.
            </p>

            <p className="text-signal-red font-semibold mb-6">Action required: Review Q3 budgets by July 15.</p>

            <div className="text-sm text-steel-gray">
              <span className="text-authority-navy font-mono">#CFO</span>{" "}
              <span className="text-authority-navy font-mono">#AIBudget</span>{" "}
              <span className="text-authority-navy font-mono">#FinanceLeadership</span>{" "}
              <span className="text-authority-navy font-mono">#OpenAI</span>{" "}
              <span className="text-authority-navy font-mono">#BudgetPlanning</span>
            </div>
          </div>

          <div className="h-48 bg-data-gray border-t border-shadow-gray flex items-center justify-center bg-grid-pattern">
            <div className="text-center">
              <div className="font-display text-4xl font-bold text-signal-red mb-2">+47%</div>
              <div className="text-sm text-steel-gray">Q3 Enterprise AI Spending Growth</div>
              <div className="font-mono text-xs text-steel-gray mt-2">SIGNAL STRENGTH: HIGH • CONFIDENCE: 89%</div>
            </div>
          </div>

          <div className="flex justify-between items-center p-4 border-t border-shadow-gray text-sm text-steel-gray">
            <div>👍 142 • 💬 28 • 🔄 15</div>
            <div>1,247 impressions</div>
          </div>
        </div>

        <h4 className="font-body font-semibold mb-4">Template 2: Data Insight Post</h4>
        <div className="bg-data-white border border-grid-gray shadow-sm overflow-hidden mb-8">
          <div className="flex items-center gap-4 p-4 border-b border-shadow-gray">
            <div className="w-10 h-10 bg-terminal-black text-paper-white flex items-center justify-center font-body font-bold text-sm relative">
              A<span className="text-signal-red">i</span>FW
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-signal-red"></div>
            </div>
            <div>
              <div className="font-body font-semibold">AI Finance Weekly</div>
              <div className="text-xs text-steel-gray">Intelligence Platform • 4h</div>
            </div>
          </div>

          <div className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="inline-block bg-authority-navy text-paper-white px-3 py-1 font-mono text-xs font-semibold uppercase">
                  DATA INTELLIGENCE
                </span>
                <div className="inline-flex">
                  <SignalBars strength={3} />
                </div>
              </div>
              <FilterSeal size="medium" signalStrength="MED" />
            </div>

            <p className="text-lg font-medium mb-4 leading-relaxed">
              <strong>Reality Check: Only 34% of finance teams report positive ROI from AI implementations.</strong>
            </p>

            <p className="mb-4">The numbers that matter:</p>

            <div className="bg-data-gray border-l-4 border-l-market-amber p-4 font-mono text-sm mb-4">
              MEDIAN SUCCESS TIMELINE: 18 months
              <br />
              TOP QUARTILE PERFORMERS: 12 months
              <br />
              FAILURE RATE: 66%
              <br />
              AVERAGE INVESTMENT: $247K
            </div>

            <p className="mb-3">What separates successful implementations?</p>

            <div className="space-y-2 mb-4">
              <p>✅ Clear ROI metrics defined upfront</p>
              <p>✅ Finance-led project management</p>
              <p>✅ Phased rollout vs. big bang approach</p>
            </div>

            <p className="text-authority-navy text-sm mb-4">Source: AIFW survey of 312 finance teams, June 2025</p>

            <div className="text-sm text-steel-gray">
              <span className="text-authority-navy font-mono">#AIImplementation</span>{" "}
              <span className="text-authority-navy font-mono">#FinanceROI</span>{" "}
              <span className="text-authority-navy font-mono">#CFOInsights</span>
            </div>
          </div>

          <div className="flex justify-between items-center p-4 border-t border-shadow-gray text-sm text-steel-gray">
            <div>👍 89 • 💬 12 • 🔄 8</div>
            <div>892 impressions</div>
          </div>
        </div>

        <h3 className="font-headline text-xl font-medium text-ink-black mb-6">X (Twitter) Content Templates</h3>

        <h4 className="font-body font-semibold mb-4">Template 1: Breaking News Thread</h4>
        <div className="bg-newsprint-cream border border-shadow-gray p-6 mb-6">
          <div className="font-mono text-xs text-steel-gray mb-4">TWITTER THREAD TEMPLATE</div>

          <div className="space-y-4">
            <div className="border-l-4 border-l-terminal-black pl-4">
              <div className="font-semibold mb-2">Tweet 1/5 🧵</div>
              <p className="mb-2">🚨 BREAKING: Microsoft just announced Copilot for Finance.</p>
              <p className="mb-2">CFOs need to know 3 things immediately:</p>
              <p className="text-signal-red">Thread ↓</p>
            </div>

            <div className="border-l-4 border-l-terminal-black pl-4">
              <div className="font-semibold mb-2">Tweet 2/5</div>
              <p className="mb-2">💰 PRICING IMPACT: $30/user/month on top of existing Office licenses</p>
              <p>For a 100-person finance team, that's $36K annually in NEW costs</p>
            </div>

            <div className="border-l-4 border-l-terminal-black pl-4">
              <div className="font-semibold mb-2">Tweet 3/5</div>
              <p className="mb-2">⚠️ BUDGET IMPLICATIONS: This wasn't in your 2025 software budget</p>
              <p>67% of CFOs report surprise AI costs are the #1 budget variance driver this year</p>
            </div>
          </div>

          <div className="text-sm text-steel-gray mt-4">
            Hashtags: <span className="text-authority-navy font-mono">#CFO</span>{" "}
            <span className="text-authority-navy font-mono">#Microsoft</span>{" "}
            <span className="text-authority-navy font-mono">#AIFinance</span>
          </div>
        </div>

        <h4 className="font-body font-semibold mb-4">Template 2: Quick Insight Tweet</h4>
        <div className="bg-newsprint-cream border border-shadow-gray p-6">
          <div className="font-mono text-xs text-steel-gray mb-4">SINGLE TWEET TEMPLATE</div>

          <div className="border-l-4 border-l-signal-red pl-4">
            <p className="mb-2">📊 Signal detected:</p>
            <p className="mb-2">AI compliance costs jumped 23% in Q2</p>
            <p className="mb-2">New EU regulations are hitting finance teams harder than expected</p>
            <p className="mb-2">CFOs: Budget an extra 15-20% for compliance tooling</p>
            <p className="text-authority-navy font-mono">#AICompliance #CFOAlert</p>
          </div>
        </div>
      </section>

      {/* Performance Metrics & KPIs */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Performance Metrics & KPIs</h2>

        <h3 className="font-headline text-xl font-medium text-ink-black mb-6">Primary Success Metrics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-data-white border border-grid-gray p-6 text-center shadow-sm">
            <div className="font-display text-3xl font-bold text-signal-red mb-2">25K</div>
            <div className="font-mono text-xs uppercase text-steel-gray mb-1">Target Followers</div>
            <div className="text-xs text-steel-gray">LinkedIn by Q4 2025</div>
          </div>

          <div className="bg-data-white border border-grid-gray p-6 text-center shadow-sm">
            <div className="font-display text-3xl font-bold text-signal-red mb-2">4.5%</div>
            <div className="font-mono text-xs uppercase text-steel-gray mb-1">Engagement Rate</div>
            <div className="text-xs text-steel-gray">LinkedIn target</div>
          </div>

          <div className="bg-data-white border border-grid-gray p-6 text-center shadow-sm">
            <div className="font-display text-3xl font-bold text-signal-red mb-2">15%</div>
            <div className="font-mono text-xs uppercase text-steel-gray mb-1">Click-through Rate</div>
            <div className="text-xs text-steel-gray">Newsletter signups</div>
          </div>

          <div className="bg-data-white border border-grid-gray p-6 text-center shadow-sm">
            <div className="font-display text-3xl font-bold text-signal-red mb-2">85%</div>
            <div className="font-mono text-xs uppercase text-steel-gray mb-1">Audience Quality</div>
            <div className="text-xs text-steel-gray">Finance professionals</div>
          </div>
        </div>

        <h3 className="font-headline text-xl font-medium text-ink-black mb-6">Platform-Specific KPIs</h3>
        <div className="bg-terminal-black text-paper-white p-8">
          <div className="font-mono text-xs text-market-amber mb-4 uppercase">Monthly Performance Targets</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
            <div>
              <div className="font-semibold mb-3">LINKEDIN:</div>
              <div className="space-y-1">
                <div>→ Follower Growth: +500/month</div>
                <div>→ Post Engagement: 4.5% average</div>
                <div>→ Newsletter Conversions: 150/month</div>
                <div>→ Thought Leadership Score: Top 5% in finance</div>
              </div>
            </div>

            <div>
              <div className="font-semibold mb-3">X (TWITTER):</div>
              <div className="space-y-1">
                <div>→ Follower Growth: +300/month</div>
                <div>→ Tweet Engagement: 2.8% average</div>
                <div>→ Profile Visits: 2,500/month</div>
                <div>→ Retweets from Finance Leaders: 25/month</div>
              </div>
            </div>

            <div>
              <div className="font-semibold mb-3">YOUTUBE:</div>
              <div className="space-y-1">
                <div>→ Subscriber Growth: +200/month</div>
                <div>→ Average View Duration: &gt;60%</div>
                <div>→ Monthly Views: 5,000+</div>
                <div>→ Comments from Finance Professionals: 50/month</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tools & Resources */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Tools & Resources</h2>

        <h3 className="font-headline text-xl font-medium text-ink-black mb-6">Social Media Management Stack</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="bg-data-white border border-grid-gray p-6 shadow-sm">
            <h4 className="font-body font-semibold mb-4">Publishing & Scheduling</h4>
            <ul className="space-y-2 text-sm text-steel-gray">
              <li>
                <strong>Buffer:</strong> Multi-platform scheduling
              </li>
              <li>
                <strong>Hootsuite:</strong> Enterprise social management
              </li>
              <li>
                <strong>Later:</strong> Visual content calendar
              </li>
              <li>
                <strong>Native platforms:</strong> For immediate/breaking content
              </li>
            </ul>
          </div>

          <div className="bg-data-white border border-grid-gray p-6 shadow-sm">
            <h4 className="font-body font-semibold mb-4">Analytics & Monitoring</h4>
            <ul className="space-y-2 text-sm text-steel-gray">
              <li>
                <strong>LinkedIn Analytics:</strong> Native platform insights
              </li>
              <li>
                <strong>Twitter Analytics:</strong> Engagement tracking
              </li>
              <li>
                <strong>Sprout Social:</strong> Cross-platform reporting
              </li>
              <li>
                <strong>Google Analytics:</strong> Website traffic from social
              </li>
            </ul>
          </div>

          <div className="bg-data-white border border-grid-gray p-6 shadow-sm">
            <h4 className="font-body font-semibold mb-4">Content Creation</h4>
            <ul className="space-y-2 text-sm text-steel-gray">
              <li>
                <strong>Canva Pro:</strong> Quick graphic creation
              </li>
              <li>
                <strong>Figma:</strong> Advanced chart design
              </li>
              <li>
                <strong>Loom:</strong> Screen recording for tutorials
              </li>
              <li>
                <strong>Adobe Creative Suite:</strong> Professional assets
              </li>
            </ul>
          </div>
        </div>

        <h3 className="font-headline text-xl font-medium text-ink-black mb-6">Asset Library Organization</h3>
        <div className="bg-terminal-black text-paper-white p-8">
          <div className="font-mono text-xs text-market-amber mb-4 uppercase">Social Media Asset Structure</div>
          <div className="font-mono text-sm space-y-1">
            <div>01_Brand_Assets/</div>
            <div className="ml-4">├── Profile_Images/</div>
            <div className="ml-8">│ ├── LinkedIn_400x400/</div>
            <div className="ml-8">│ ├── Twitter_400x400/</div>
            <div className="ml-8">│ └── Instagram_400x400/</div>
            <div className="ml-4">├── Cover_Images/</div>
            <div className="ml-8">│ ├── LinkedIn_1584x396/</div>
            <div className="ml-8">│ └── Twitter_1500x500/</div>
            <div className="ml-4">└── Logo_Variations/</div>
            <div className="mt-4">02_Content_Templates/</div>
            <div className="ml-4">├── Post_Templates/</div>
            <div className="ml-8">│ ├── Data_Visualization/</div>
            <div className="ml-8">│ ├── Quote_Graphics/</div>
            <div className="ml-8">│ └── Video_Thumbnails/</div>
            <div className="ml-4">├── Story_Templates/</div>
            <div className="ml-4">└── Video_Assets/</div>
            <div className="mt-4">03_Content_Library/</div>
            <div className="ml-4">├── Published_Content/</div>
            <div className="ml-8">│ ├── 2025_Q3/</div>
            <div className="ml-8">│ └── 2025_Q4/</div>
            <div className="ml-4">└── Stock_Graphics/</div>
          </div>
        </div>
      </section>

      {/* Final Implementation */}
      <div className="bg-terminal-black text-paper-white p-8 text-center">
        <h2 className="font-headline text-2xl font-semibold mb-4 text-paper-white">Social Media Kit v8.0 Complete</h2>
        <SignalWave className="w-48 mx-auto mb-4" />
        <p className="text-lg mb-2">Complete Platform Strategy & Implementation Guide</p>
        <p className="opacity-80 mb-4">
          Professional social media execution for building the definitive AI finance intelligence community.
        </p>

        <div className="font-mono text-sm opacity-70">
          LinkedIn • X (Twitter) • YouTube • Instagram
          <br />
          Signal Detection • Community Building • Thought Leadership
        </div>
      </div>
    </div>
  )
}
