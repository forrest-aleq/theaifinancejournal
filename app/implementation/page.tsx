import { SignalWave } from "@/components/signal-wave"

export default function ImplementationPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-16">
        <h1 className="font-display font-bold text-5xl text-ink-black mb-4">Implementation & Governance</h1>
        <SignalWave className="w-64 mb-6" />
        <p className="text-xl text-steel-gray max-w-3xl">
          Asset management, vendor guidelines, approval processes, rollout strategy, and brand governance for consistent
          implementation across all touchpoints.
        </p>
      </div>

      {/* Brand Asset Management */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Brand Asset Management</h2>

        <div className="bg-terminal-black text-paper-white p-8 border-l-4 border-l-market-amber mb-8">
          <div className="text-market-amber font-semibold mb-4 font-mono">ASSET ORGANIZATION SYSTEM</div>
          <div className="font-mono text-sm space-y-1">
            <div>01_Brand_Foundation/</div>
            <div>├── Logo_System/</div>
            <div>│ ├── Primary_Wordmarks/</div>
            <div>│ ├── Monograms/</div>
            <div>│ └── Platform_Variants/</div>
            <div>├── Typography/</div>
            <div>│ ├── Font_Files/</div>
            <div>│ └── Specimens/</div>
            <div>└── Color_Palettes/</div>
            <div className="mt-4">02_Platform_Templates/</div>
            <div>├── Newsletter/</div>
            <div>├── Podcast/</div>
            <div>├── Social_Media/</div>
            <div>└── Website/</div>
            <div className="mt-4">03_Content_Library/</div>
            <div>├── Photography/</div>
            <div>├── Data_Visualizations/</div>
            <div>└── Motion_Graphics/</div>
          </div>
        </div>
      </section>

      {/* Vendor Guidelines */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Vendor Guidelines</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
            <h3 className="font-headline text-xl font-semibold mb-4">External Designer Onboarding</h3>
            <ul className="space-y-3">
              <li>
                <strong>Brand guidelines review:</strong> Complete document walkthrough
              </li>
              <li>
                <strong>Asset access:</strong> Shared folder with organized files
              </li>
              <li>
                <strong>Template provision:</strong> Platform-specific starting templates
              </li>
              <li>
                <strong>Style guide:</strong> Quick reference card for key specifications
              </li>
              <li>
                <strong>Contact protocol:</strong> Direct line for brand questions
              </li>
              <li>
                <strong>Review process:</strong> Approval stages and feedback loops
              </li>
            </ul>
          </div>

          <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
            <h3 className="font-headline text-xl font-semibold mb-4">Approval Workflow</h3>
            <ul className="space-y-3">
              <li>
                <strong>Initial concept:</strong> Brand compliance review
              </li>
              <li>
                <strong>Design development:</strong> Technical specification check
              </li>
              <li>
                <strong>Content review:</strong> Editorial voice and tone verification
              </li>
              <li>
                <strong>Final approval:</strong> Quality control checklist completion
              </li>
              <li>
                <strong>Asset delivery:</strong> Organized file delivery with naming
              </li>
              <li>
                <strong>Archive:</strong> Centralized storage and version control
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Rollout Strategy */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Rollout Strategy</h2>

        <div className="bg-data-gray p-8 border border-grid-gray">
          <h3 className="font-headline text-xl font-semibold mb-6">Implementation Timeline</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-data-white border border-grid-gray p-6 text-center">
              <div className="font-mono text-sm text-signal-red mb-2">WEEK 1-2</div>
              <div className="font-body font-semibold mb-4">Core Assets</div>
              <ul className="text-sm text-left space-y-1">
                <li>• Logo variations</li>
                <li>• Color specifications</li>
                <li>• Typography system</li>
                <li>• Basic templates</li>
              </ul>
            </div>

            <div className="bg-data-white border border-grid-gray p-6 text-center">
              <div className="font-mono text-sm text-market-amber mb-2">WEEK 3-4</div>
              <div className="font-body font-semibold mb-4">Platform Launch</div>
              <ul className="text-sm text-left space-y-1">
                <li>• Newsletter redesign</li>
                <li>• Social media update</li>
                <li>• Website integration</li>
                <li>• Email signatures</li>
              </ul>
            </div>

            <div className="bg-data-white border border-grid-gray p-6 text-center">
              <div className="font-mono text-sm text-authority-navy mb-2">WEEK 5-6</div>
              <div className="font-body font-semibold mb-4">Content Systems</div>
              <ul className="text-sm text-left space-y-1">
                <li>• Podcast covers</li>
                <li>• Data viz templates</li>
                <li>• JTBD frameworks</li>
                <li>• Print materials</li>
              </ul>
            </div>

            <div className="bg-data-white border border-grid-gray p-6 text-center">
              <div className="font-mono text-sm text-signal-green mb-2">WEEK 7-8</div>
              <div className="font-body font-semibold mb-4">Optimization</div>
              <ul className="text-sm text-left space-y-1">
                <li>• Performance review</li>
                <li>• User feedback integration</li>
                <li>• Process refinement</li>
                <li>• Team training</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Governance */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Brand Governance</h2>

        <div className="bg-newsprint-cream border border-shadow-gray p-8 mb-8">
          <h3 className="font-headline text-xl font-semibold mb-6">Usage Rights & Restrictions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-body font-medium mb-4">Approved Usage</h4>
              <ul className="space-y-2">
                <li>• Official AI Finance Weekly communications</li>
                <li>• Partner collaborations with approval</li>
                <li>• Press and media usage with attribution</li>
                <li>• Educational content with permission</li>
                <li>• Internal team presentations and materials</li>
                <li>• Authorized vendor implementations</li>
              </ul>
            </div>

            <div>
              <h4 className="font-body font-medium mb-4">Prohibited Usage</h4>
              <ul className="space-y-2">
                <li>• Modification of logo elements or proportions</li>
                <li>• Use in political or controversial contexts</li>
                <li>• Commercial usage without authorization</li>
                <li>• Competitor analysis or comparison materials</li>
                <li>• Low-quality or pixelated reproductions</li>
                <li>• Usage that contradicts brand values</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-terminal-black text-paper-white p-8 border-l-4 border-l-market-amber">
          <div className="text-market-amber font-semibold mb-4 font-mono">BRAND CONTACT INFORMATION</div>
          <div className="font-mono text-sm space-y-1">
            <div>Brand Guidelines Questions: brand@aifinanceweekly.org</div>
            <div>Asset Requests: assets@aifinanceweekly.org</div>
            <div>Partnership Inquiries: partnerships@aifinanceweekly.org</div>
            <div>Vendor Onboarding: vendors@aifinanceweekly.org</div>
            <div className="mt-4">Brand Guidelines Version: 7.0</div>
            <div>Last Updated: July 2025</div>
            <div>Next Review: October 2025</div>
          </div>
        </div>
      </section>
    </div>
  )
}
