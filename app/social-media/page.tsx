import { SignalBars } from "@/components/signal-bars"
import { SignalWave } from "@/components/signal-wave"

export default function SocialMediaPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="section-spacing">
        <h1 className="font-display font-bold text-6xl text-ink-black mb-4 leading-tight">AI Finance Weekly</h1>
        <SignalWave className="w-64 mb-6" />
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="font-mono text-steel-gray uppercase tracking-wider text-sm mb-2">
              Social Media Kit & Guidelines
            </p>
            <p className="font-headline text-2xl text-authority-navy font-semibold">
              Complete Platform Strategy & Templates
            </p>
          </div>
          <div className="text-right font-mono text-sm text-steel-gray">
            <div>Version 8.0</div>
            <div>July 2025</div>
            <div>Social Media Executive</div>
          </div>
        </div>

        <div className="terminal-box">
          <div className="font-mono text-market-amber font-semibold mb-4 uppercase">Social Media Mission</div>
          <div className="leading-relaxed">
            → Establish AI Finance Weekly as the definitive voice for AI intelligence in finance
            <br />→ Build community of 25,000+ engaged finance professionals
            <br />→ Drive newsletter subscriptions and podcast downloads
            <br />→ Position thought leadership through signal detection expertise
            <br />→ Generate qualified leads for enterprise consulting opportunities
          </div>
        </div>
      </div>

      {/* Platform Strategy Overview */}
      <div className="section-spacing">
        <h2 className="text-h2 mb-8">Platform Strategy & Positioning</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="spec-card linkedin-theme">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-authority-navy text-paper-white flex items-center justify-center font-bold">
                in
              </div>
              <div>
                <h4 className="text-h4 mb-0 text-authority-navy">LinkedIn</h4>
                <div className="text-sm text-steel-gray">Primary Platform</div>
              </div>
            </div>

            <h4 className="text-h4">Strategy Focus</h4>
            <ul className="space-y-1 mb-6 text-sm leading-relaxed">
              <li>Thought leadership content</li>
              <li>C-suite engagement</li>
              <li>Professional networking</li>
              <li>Industry insights sharing</li>
              <li>Newsletter subscriber acquisition</li>
            </ul>

            <h4 className="text-h4">Content Mix</h4>
            <div className="font-mono text-sm text-steel-gray mb-6 leading-relaxed">
              40% - Original analysis
              <br />
              25% - Curated insights
              <br />
              20% - Data visualizations
              <br />
              10% - Behind the scenes
              <br />
              5% - Community engagement
            </div>

            <h4 className="text-h4">Posting Frequency</h4>
            <div className="font-mono text-sm text-authority-navy">
              Daily posts • 5-7 times/week
              <br />
              Peak times: 8-9 AM, 12-1 PM EST
            </div>
          </div>

          <div className="spec-card twitter-theme">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-terminal-black text-paper-white flex items-center justify-center font-bold font-display">
                𝕏
              </div>
              <div>
                <h4 className="text-h4 mb-0 text-terminal-black">X (Twitter)</h4>
                <div className="text-sm text-steel-gray">Real-time Intelligence</div>
              </div>
            </div>

            <h4 className="text-h4">Strategy Focus</h4>
            <ul className="space-y-1 mb-6 text-sm leading-relaxed">
              <li>Breaking AI developments</li>
              <li>Real-time market analysis</li>
              <li>Thread storytelling</li>
              <li>Industry conversations</li>
              <li>Signal detection alerts</li>
            </ul>

            <h4 className="text-h4">Content Mix</h4>
            <div className="font-mono text-sm text-steel-gray mb-6 leading-relaxed">
              50% - Breaking news analysis
              <br />
              20% - Thread deep-dives
              <br />
              15% - Market observations
              <br />
              10% - Engagement/replies
              <br />
              5% - Newsletter promotion
            </div>

            <h4 className="text-h4">Posting Frequency</h4>
            <div className="font-mono text-sm text-authority-navy">
              3-5 posts daily
              <br />
              Peak times: 9 AM, 1 PM, 6 PM EST
            </div>
          </div>

          <div className="spec-card youtube-theme">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-signal-red text-paper-white flex items-center justify-center font-bold">
                ▶
              </div>
              <div>
                <h4 className="text-h4 mb-0 text-signal-red">YouTube</h4>
                <div className="text-sm text-steel-gray">Long-form Content</div>
              </div>
            </div>

            <h4 className="text-h4">Strategy Focus</h4>
            <ul className="space-y-1 mb-6 text-sm leading-relaxed">
              <li>Deep-dive analysis videos</li>
              <li>CFO interview series</li>
              <li>AI tool demonstrations</li>
              <li>Market trend explanations</li>
              <li>Educational frameworks</li>
            </ul>

            <h4 className="text-h4">Content Mix</h4>
            <div className="font-mono text-sm text-steel-gray mb-6 leading-relaxed">
              40% - Analysis videos (10-15 min)
              <br />
              30% - Interview content (20-30 min)
              <br />
              20% - Quick insights (3-5 min)
              <br />
              10% - Behind the scenes
            </div>

            <h4 className="text-h4">Posting Frequency</h4>
            <div className="font-mono text-sm text-authority-navy">
              2-3 videos/week
              <br />
              Tuesday/Thursday uploads
            </div>
          </div>

          <div className="spec-card" style={{ borderLeft: "4px solid var(--market-amber)" }}>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-market-amber text-ink-black flex items-center justify-center font-bold">
                📷
              </div>
              <div>
                <h4 className="text-h4 mb-0 text-market-amber">Instagram</h4>
                <div className="text-sm text-steel-gray">Visual Storytelling</div>
              </div>
            </div>

            <h4 className="text-h4">Strategy Focus</h4>
            <ul className="space-y-1 mb-6 text-sm leading-relaxed">
              <li>Data visualization stories</li>
              <li>Behind-the-scenes content</li>
              <li>Chart and infographic posts</li>
              <li>Personal brand building</li>
              <li>Visual thought leadership</li>
            </ul>

            <h4 className="text-h4">Content Mix</h4>
            <div className="font-mono text-sm text-steel-gray mb-6 leading-relaxed">
              60% - Data visualizations
              <br />
              20% - Stories/behind scenes
              <br />
              15% - Carousel insights
              <br />
              5% - Personal content
            </div>

            <h4 className="text-h4">Posting Frequency</h4>
            <div className="font-mono text-sm text-authority-navy">
              3-4 posts/week
              <br />
              Daily Stories
            </div>
          </div>
        </div>
      </div>

      {/* Profile Setup & Branding */}
      <div className="section-spacing">
        <h2 className="text-h2 mb-8">Profile Setup & Branding</h2>

        <h3 className="text-h3">Universal Profile Elements</h3>
        <div className="editorial-card">
          <div className="flex items-center gap-8 mb-8">
            <div className="post-avatar" style={{ width: "80px", height: "80px", fontSize: "1.5rem" }}>
              A<span style={{ color: "var(--signal-red)" }}>i</span>FW
            </div>
            <div>
              <h4 className="text-h4 mb-0">AI Finance Weekly</h4>
              <div className="text-steel-gray mb-2">@aifinanceweekly</div>
              <div className="text-sm text-authority-navy">Intelligence Platform for Finance Professionals</div>
            </div>
          </div>

          <h4 className="text-h4">Universal Bio Template</h4>
          <div className="bg-paper-white border border-grid-gray p-6 rounded-lg">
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

        <h3 className="text-h3">Platform-Specific Profile Requirements</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="spec-card linkedin-theme">
            <h4 className="text-h4">LinkedIn Profile Specs</h4>
            <div className="font-mono text-sm leading-relaxed text-steel-gray mb-6">
              <strong>Profile Image:</strong> 400×400px
              <br />
              <strong>Cover Image:</strong> 1584×396px
              <br />
              <strong>Company Logo:</strong> 300×300px
              <br />
              <strong>Bio Length:</strong> 2,000 characters max
              <br />
              <strong>Headline:</strong> 120 characters max
            </div>

            <h4 className="text-h4">LinkedIn-Specific Bio</h4>
            <div className="bg-paper-white border border-grid-gray p-6 rounded-lg">
              <p className="mb-4">
                <strong>AI Finance Weekly | Intelligence Platform</strong>
              </p>
              <p className="mb-4">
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

          <div className="spec-card twitter-theme">
            <h4 className="text-h4">X (Twitter) Profile Specs</h4>
            <div className="font-mono text-sm leading-relaxed text-steel-gray mb-6">
              <strong>Profile Image:</strong> 400×400px
              <br />
              <strong>Header Image:</strong> 1500×500px
              <br />
              <strong>Bio Length:</strong> 160 characters max
              <br />
              <strong>Display Name:</strong> 50 characters max
              <br />
              <strong>Username:</strong> @aifinanceweekly
            </div>

            <h4 className="text-h4">Twitter-Specific Bio</h4>
            <div className="bg-paper-white border border-grid-gray p-6 rounded-lg">
              <p>
                📊 AI intelligence for finance professionals
                <br />🎯 Signal detection • No hype
                <br />📧 Newsletter ↓
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content Templates & Examples */}
      <div className="section-spacing">
        <h2 className="text-h2 mb-8">Content Templates & Examples</h2>

        <h3 className="text-h3">LinkedIn Content Templates</h3>

        <h4 className="text-h4">Template 1: Market Analysis Post</h4>
        <div className="post-mockup">
          <div className="post-header">
            <div className="post-avatar">
              A<span style={{ color: "var(--signal-red)" }}>i</span>FW
            </div>
            <div>
              <div className="font-semibold">AI Finance Weekly</div>
              <div className="text-sm text-steel-gray">Intelligence Platform • 2h</div>
            </div>
          </div>

          <div className="post-content">
            <div className="mb-4">
              <span className="intel-badge high-signal">PASSES LITMUS TEST</span>
              <div className="inline-flex ml-4">
                <SignalBars strength={5} />
              </div>
            </div>

            <p className="text-lg mb-4 leading-relaxed font-semibold">
              CFO Alert: OpenAI's enterprise pricing just triggered emergency budget reviews at 67% of Fortune 500
              companies.
            </p>

            <p className="mb-4">Three immediate financial implications every finance team needs to address:</p>

            <p className="mb-4">
              ↗️ <strong>Q3 Software Budget Pressure:</strong> $25/user/month could increase departmental AI spending by
              40-60%
            </p>

            <p className="mb-4">
              🔄 <strong>Vendor Consolidation Decision:</strong> Choose between specialized tools vs. enterprise
              platform
            </p>

            <p className="mb-4">
              ⏰ <strong>ROI Justification Timeline:</strong> Board-level approval needed within 90 days
            </p>

            <p className="mb-4">
              Our analysis of 200+ CFO responses reveals most are running emergency scenarios to accommodate tools that
              weren't on their radar 90 days ago.
            </p>

            <p className="text-signal-red font-semibold mb-6">Action required: Review Q3 budgets by July 15.</p>

            <div className="text-sm text-steel-gray">
              <span className="hashtag">#CFO</span> <span className="hashtag">#AIBudget</span>{" "}
              <span className="hashtag">#FinanceLeadership</span> <span className="hashtag">#OpenAI</span>{" "}
              <span className="hashtag">#BudgetPlanning</span>
            </div>
          </div>

          <div className="post-image">
            <div className="text-center">
              <div className="font-display text-4xl text-signal-red mb-2">+47%</div>
              <div className="text-sm">Q3 Enterprise AI Spending Growth</div>
              <div className="mt-4 text-xs">SIGNAL STRENGTH: HIGH • CONFIDENCE: 89%</div>
            </div>
          </div>

          <div className="post-stats">
            <div>👍 142 • 💬 28 • 🔄 15</div>
            <div>1,247 impressions</div>
          </div>
        </div>

        <h4 className="text-h4">Template 2: Data Insight Post</h4>
        <div className="post-mockup">
          <div className="post-header">
            <div className="post-avatar">
              A<span style={{ color: "var(--signal-red)" }}>i</span>FW
            </div>
            <div>
              <div className="font-semibold">AI Finance Weekly</div>
              <div className="text-sm text-steel-gray">Intelligence Platform • 4h</div>
            </div>
          </div>

          <div className="post-content">
            <div className="mb-4">
              <span className="intel-badge">DATA INTELLIGENCE</span>
              <div className="inline-flex ml-4">
                <SignalBars strength={3} />
              </div>
            </div>

            <p className="text-lg mb-4 leading-relaxed font-semibold">
              Reality Check: Only 34% of finance teams report positive ROI from AI implementations.
            </p>

            <p className="mb-4">The numbers that matter:</p>

            <div className="bg-data-gray p-4 border-l-4 border-market-amber font-mono text-sm mb-4 leading-relaxed">
              MEDIAN SUCCESS TIMELINE: 18 months
              <br />
              TOP QUARTILE PERFORMERS: 12 months
              <br />
              FAILURE RATE: 66%
              <br />
              AVERAGE INVESTMENT: $247K
            </div>

            <p className="mb-4">What separates successful implementations?</p>

            <p className="mb-2">✅ Clear ROI metrics defined upfront</p>
            <p className="mb-2">✅ Finance-led project management</p>
            <p className="mb-4">✅ Phased rollout vs. big bang approach</p>

            <p className="text-authority-navy mb-6">Source: AIFW survey of 312 finance teams, June 2025</p>

            <div className="text-sm text-steel-gray">
              <span className="hashtag">#AIImplementation</span> <span className="hashtag">#FinanceROI</span>{" "}
              <span className="hashtag">#CFOInsights</span>
            </div>
          </div>

          <div className="post-stats">
            <div>👍 89 • 💬 12 • 🔄 8</div>
            <div>892 impressions</div>
          </div>
        </div>
      </div>

      {/* Performance Metrics & KPIs */}
      <div className="section-spacing">
        <h2 className="text-h2 mb-8">Performance Metrics & KPIs</h2>

        <h3 className="text-h3">Primary Success Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="metric-card">
            <div className="metric-number">25K</div>
            <div className="metric-label">Target Followers</div>
            <div className="text-sm text-steel-gray mt-2">LinkedIn by Q4 2025</div>
          </div>

          <div className="metric-card">
            <div className="metric-number">4.5%</div>
            <div className="metric-label">Engagement Rate</div>
            <div className="text-sm text-steel-gray mt-2">LinkedIn target</div>
          </div>

          <div className="metric-card">
            <div className="metric-number">15%</div>
            <div className="metric-label">Click-through Rate</div>
            <div className="text-sm text-steel-gray mt-2">Newsletter signups</div>
          </div>

          <div className="metric-card">
            <div className="metric-number">85%</div>
            <div className="metric-label">Audience Quality</div>
            <div className="text-sm text-steel-gray mt-2">Finance professionals</div>
          </div>
        </div>

        <h3 className="text-h3">Platform-Specific KPIs</h3>
        <div className="terminal-box">
          <div className="font-mono text-market-amber font-semibold mb-4 uppercase">Monthly Performance Targets</div>
          <div className="leading-relaxed">
            <strong>LINKEDIN:</strong>
            <br />→ Follower Growth: +500/month
            <br />→ Post Engagement: 4.5% average
            <br />→ Newsletter Conversions: 150/month
            <br />→ Thought Leadership Score: Top 5% in finance
            <br />
            <br />
            <strong>X (TWITTER):</strong>
            <br />→ Follower Growth: +300/month
            <br />→ Tweet Engagement: 2.8% average
            <br />→ Profile Visits: 2,500/month
            <br />→ Retweets from Finance Leaders: 25/month
            <br />
            <br />
            <strong>YOUTUBE:</strong>
            <br />→ Subscriber Growth: +200/month
            <br />→ Average View Duration: {">"} 60%
            <br />→ Monthly Views: 5,000+
            <br />→ Comments from Finance Professionals: 50/month
          </div>
        </div>
      </div>

      {/* Final Implementation */}
      <div className="section-spacing">
        <div className="bg-terminal-black text-paper-white p-12 text-center rounded-lg">
          <h2 className="font-headline text-3xl font-semibold text-paper-white mb-8">Social Media Kit v8.0 Complete</h2>
          <SignalWave className="w-48 mx-auto mb-8" />
          <p className="text-lg mb-4">Complete Platform Strategy & Implementation Guide</p>
          <p className="opacity-80 mb-8">
            Professional social media execution for building the definitive AI finance intelligence community.
          </p>

          <div className="font-mono text-sm opacity-70">
            LinkedIn • X (Twitter) • YouTube • Instagram
            <br />
            Signal Detection • Community Building • Thought Leadership
          </div>
        </div>
      </div>
    </div>
  )
}
