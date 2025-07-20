import { SignalBars } from "@/components/signal-bars"
import { SignalWave } from "@/components/signal-wave"
import Link from "next/link"

export default function JTBDPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-16">
        <Link href="/platforms" className="text-steel-gray hover:text-ink-black mb-4 inline-block">
          ← Back to Platforms
        </Link>
        <h1 className="font-display font-bold text-5xl text-ink-black mb-4">JTBD Framework Templates</h1>
        <SignalWave className="w-64 mb-6" />
        <p className="text-xl text-steel-gray max-w-3xl">
          Jobs-to-be-Done framework templates for jtbd.finance including AI tool evaluation, ROI calculation, and
          implementation confidence systems.
        </p>
      </div>

      {/* Framework Visualization */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">AI Tool Evaluation Framework</h2>

        <div className="bg-data-white border border-grid-gray p-12 shadow-sm grid-pattern mb-8">
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-grid-gray">
            <div className="font-headline font-bold text-2xl text-terminal-black">Financial Reporting Automation</div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm text-steel-gray">CONFIDENCE:</span>
              <SignalBars strength={5} />
              <span className="font-mono text-sm text-steel-gray">HIGH (94%)</span>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-6 items-center mb-8">
            <div className="bg-data-gray border-2 border-grid-gray p-6 text-center">
              <div className="font-mono text-xs uppercase text-steel-gray mb-3">Job to be Done</div>
              <div className="font-body font-semibold text-terminal-black mb-2">
                Automate monthly financial reporting
              </div>
              <div className="text-xs text-steel-gray">Current: 40 hours/month manual work</div>
            </div>

            <div className="text-3xl text-steel-gray text-center">→</div>

            <div className="bg-signal-red/5 border-2 border-signal-red p-6 text-center">
              <div className="font-mono text-xs uppercase text-steel-gray mb-3">AI Solution</div>
              <div className="font-body font-semibold text-terminal-black mb-2">GPT-4 + Financial APIs</div>
              <div className="text-xs text-steel-gray">Implementation: 2-3 weeks</div>
            </div>

            <div className="text-3xl text-steel-gray text-center">→</div>

            <div className="bg-data-gray border-2 border-grid-gray p-6 text-center">
              <div className="font-mono text-xs uppercase text-steel-gray mb-3">Financial Impact</div>
              <div className="font-body font-semibold text-terminal-black mb-1">$180K annual savings</div>
              <div className="text-xs text-steel-gray">40 hours → 8 hours/month</div>
            </div>
          </div>

          <div className="bg-terminal-black text-paper-white p-8 border-l-4 border-l-market-amber">
            <div className="text-market-amber font-semibold mb-3 font-mono">SIGNAL ANALYSIS</div>
            <div className="text-sm mb-4">
              High-confidence use case with measurable ROI and proven implementations across 50+ finance teams. Average
              implementation time: 18 days. Success rate: 89%.
            </div>
            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <div className="font-mono text-lg font-bold text-signal-green">89%</div>
                <div className="font-mono text-xs opacity-80">Success Rate</div>
              </div>
              <div>
                <div className="font-mono text-lg font-bold text-market-amber">18 days</div>
                <div className="font-mono text-xs opacity-80">Avg Implementation</div>
              </div>
              <div>
                <div className="font-mono text-lg font-bold text-paper-white">6.2x</div>
                <div className="font-mono text-xs opacity-80">ROI Multiple</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROI Calculator Template */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">ROI Calculation Template</h2>

        <div className="bg-newsprint-cream border border-shadow-gray p-8 mb-8">
          <h3 className="font-headline text-xl font-semibold mb-6">Financial Impact Calculator</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="bg-data-white border border-grid-gray p-6">
              <h4 className="font-body font-semibold mb-4 text-signal-red">Current State Costs</h4>
              <div className="space-y-3 font-mono text-sm">
                <div className="flex justify-between">
                  <span>Manual Hours/Month:</span>
                  <span className="font-bold">40 hours</span>
                </div>
                <div className="flex justify-between">
                  <span>Hourly Rate (loaded):</span>
                  <span className="font-bold">$85/hour</span>
                </div>
                <div className="flex justify-between">
                  <span>Monthly Labor Cost:</span>
                  <span className="font-bold">$3,400</span>
                </div>
                <div className="flex justify-between border-t pt-2">
                  <span>Annual Labor Cost:</span>
                  <span className="font-bold text-lg">$40,800</span>
                </div>
              </div>
            </div>

            <div className="bg-data-white border border-grid-gray p-6">
              <h4 className="font-body font-semibold mb-4 text-signal-green">Future State Savings</h4>
              <div className="space-y-3 font-mono text-sm">
                <div className="flex justify-between">
                  <span>Automated Hours/Month:</span>
                  <span className="font-bold">32 hours</span>
                </div>
                <div className="flex justify-between">
                  <span>Remaining Manual:</span>
                  <span className="font-bold">8 hours</span>
                </div>
                <div className="flex justify-between">
                  <span>Monthly Savings:</span>
                  <span className="font-bold">$2,720</span>
                </div>
                <div className="flex justify-between border-t pt-2">
                  <span>Annual Savings:</span>
                  <span className="font-bold text-lg">$32,640</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-authority-navy text-paper-white p-6">
            <h4 className="font-body font-semibold mb-4 text-paper-white">Implementation Investment</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="font-mono text-xs text-market-amber mb-1">SETUP COSTS</div>
                <div className="font-mono text-sm space-y-1">
                  <div>AI Platform License: $2,400/year</div>
                  <div>Integration Setup: $8,000</div>
                  <div>Training & Testing: $3,000</div>
                </div>
              </div>
              <div>
                <div className="font-mono text-xs text-market-amber mb-1">ONGOING COSTS</div>
                <div className="font-mono text-sm space-y-1">
                  <div>Monthly Platform: $200</div>
                  <div>Maintenance: $500/month</div>
                  <div>Monitoring: $300/month</div>
                </div>
              </div>
              <div>
                <div className="font-mono text-xs text-market-amber mb-1">TOTAL INVESTMENT</div>
                <div className="font-mono text-sm space-y-1">
                  <div>Year 1: $25,400</div>
                  <div>Annual Ongoing: $14,400</div>
                  <div className="border-t pt-1 font-bold">Net Savings Y1: $7,240</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Implementation Confidence Matrix */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">
          Implementation Confidence Matrix
        </h2>

        <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
          <h3 className="font-headline text-xl font-semibold mb-6">Risk Assessment Framework</h3>

          <div className="grid grid-cols-4 gap-4 mb-8">
            <div className="bg-signal-green/10 border border-signal-green p-4 text-center">
              <div className="font-mono text-xs text-signal-green mb-2">LOW RISK</div>
              <SignalBars strength={5} />
              <div className="font-mono text-xs mt-2">90-100% Confidence</div>
              <div className="text-xs text-steel-gray mt-2">Proven, validated, ready to implement</div>
            </div>

            <div className="bg-market-amber/10 border border-market-amber p-4 text-center">
              <div className="font-mono text-xs text-market-amber mb-2">MEDIUM RISK</div>
              <SignalBars strength={3} />
              <div className="font-mono text-xs mt-2">70-89% Confidence</div>
              <div className="text-xs text-steel-gray mt-2">Some validation, pilot recommended</div>
            </div>

            <div className="bg-signal-red/10 border border-signal-red p-4 text-center">
              <div className="font-mono text-xs text-signal-red mb-2">HIGH RISK</div>
              <SignalBars strength={2} />
              <div className="font-mono text-xs mt-2">50-69% Confidence</div>
              <div className="text-xs text-steel-gray mt-2">Limited data, extensive testing needed</div>
            </div>

            <div className="bg-noise-gray/10 border border-noise-gray p-4 text-center">
              <div className="font-mono text-xs text-noise-gray mb-2">AVOID</div>
              <SignalBars strength={1} />
              <div className="font-mono text-xs mt-2">0-49% Confidence</div>
              <div className="text-xs text-steel-gray mt-2">Insufficient evidence, wait for more data</div>
            </div>
          </div>

          <div className="bg-data-gray p-6 border border-grid-gray">
            <h4 className="font-body font-semibold mb-4">Confidence Factors</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-body font-medium mb-3 text-signal-green">Positive Indicators</h5>
                <ul className="text-sm text-steel-gray space-y-1">
                  <li>• Multiple successful implementations (5+ companies)</li>
                  <li>• Measurable ROI within 12 months</li>
                  <li>• Vendor financial stability and support</li>
                  <li>• Integration with existing systems</li>
                  <li>• Clear implementation methodology</li>
                  <li>• Strong user adoption rates &gt;80%</li>
                </ul>
              </div>
              <div>
                <h5 className="font-body font-medium mb-3 text-signal-red">Risk Factors</h5>
                <ul className="text-sm text-steel-gray space-y-1">
                  <li>• New technology with limited track record</li>
                  <li>• High implementation complexity</li>
                  <li>• Significant change management required</li>
                  <li>• Unclear or changing vendor pricing</li>
                  <li>• Regulatory or compliance concerns</li>
                  <li>• Dependency on external data sources</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Decision Support Templates */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Decision Support Templates</h2>

        <div className="space-y-8">
          <div className="bg-newsprint-cream border border-shadow-gray p-8">
            <h3 className="font-headline text-xl font-semibold mb-6">Executive Summary Template</h3>
            <div className="bg-data-white border border-grid-gray p-6 font-mono text-sm">
              <div className="space-y-4">
                <div>
                  <span className="text-steel-gray">RECOMMENDATION:</span>
                  <span className="font-bold ml-2">[IMPLEMENT/PILOT/WAIT/AVOID]</span>
                </div>
                <div>
                  <span className="text-steel-gray">CONFIDENCE LEVEL:</span>
                  <span className="font-bold ml-2">[HIGH/MEDIUM/LOW] ([XX]%)</span>
                </div>
                <div>
                  <span className="text-steel-gray">FINANCIAL IMPACT:</span>
                  <span className="font-bold ml-2">$[XXX]K annual savings</span>
                </div>
                <div>
                  <span className="text-steel-gray">IMPLEMENTATION TIME:</span>
                  <span className="font-bold ml-2">[XX] weeks</span>
                </div>
                <div>
                  <span className="text-steel-gray">PAYBACK PERIOD:</span>
                  <span className="font-bold ml-2">[XX] months</span>
                </div>
                <div>
                  <span className="text-steel-gray">KEY RISKS:</span>
                  <span className="font-bold ml-2">[Primary risk factors]</span>
                </div>
                <div>
                  <span className="text-steel-gray">NEXT STEPS:</span>
                  <span className="font-bold ml-2">[Specific actions with timelines]</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-terminal-black text-paper-white p-8 border-l-4 border-l-signal-red">
            <h3 className="font-headline text-xl font-semibold mb-4 text-paper-white">Board Presentation Framework</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-body font-medium mb-4 text-paper-white">Slide 1: The Problem</h4>
                <div className="font-mono text-sm space-y-2">
                  <div>→ Current manual process costs</div>
                  <div>→ Time spent on low-value tasks</div>
                  <div>→ Error rates and compliance risks</div>
                  <div>→ Opportunity cost of delayed insights</div>
                </div>
              </div>
              <div>
                <h4 className="font-body font-medium mb-4 text-paper-white">Slide 2: The Solution</h4>
                <div className="font-mono text-sm space-y-2">
                  <div>→ AI tool capabilities and features</div>
                  <div>→ Integration with existing systems</div>
                  <div>→ Implementation timeline and phases</div>
                  <div>→ Success metrics and KPIs</div>
                </div>
              </div>
              <div>
                <h4 className="font-body font-medium mb-4 text-paper-white">Slide 3: Financial Impact</h4>
                <div className="font-mono text-sm space-y-2">
                  <div>→ Annual cost savings breakdown</div>
                  <div>→ Implementation investment required</div>
                  <div>→ ROI calculation and payback period</div>
                  <div>→ 3-year financial projection</div>
                </div>
              </div>
              <div>
                <h4 className="font-body font-medium mb-4 text-paper-white">Slide 4: Risk Mitigation</h4>
                <div className="font-mono text-sm space-y-2">
                  <div>→ Identified risks and probability</div>
                  <div>→ Mitigation strategies for each risk</div>
                  <div>→ Pilot approach to validate assumptions</div>
                  <div>→ Exit strategy if results don't meet targets</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Implementation Methodology */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Implementation Methodology</h2>

        <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
          <h3 className="font-headline text-xl font-semibold mb-6">90-Day Implementation Framework</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-data-gray border border-grid-gray p-6">
              <div className="font-mono text-xs text-signal-red mb-2">DAYS 1-30</div>
              <h4 className="font-body font-semibold mb-4">Discovery & Setup</h4>
              <ul className="text-sm text-steel-gray space-y-2">
                <li>• Vendor selection and contracting</li>
                <li>• Technical requirements gathering</li>
                <li>• Data mapping and integration planning</li>
                <li>• Team training and onboarding</li>
                <li>• Pilot scope definition</li>
                <li>• Success criteria establishment</li>
              </ul>
            </div>

            <div className="bg-data-gray border border-grid-gray p-6">
              <div className="font-mono text-xs text-market-amber mb-2">DAYS 31-60</div>
              <h4 className="font-body font-semibold mb-4">Pilot Implementation</h4>
              <ul className="text-sm text-steel-gray space-y-2">
                <li>• Limited scope deployment</li>
                <li>• Data integration and testing</li>
                <li>• User acceptance testing</li>
                <li>• Performance monitoring</li>
                <li>• Issue identification and resolution</li>
                <li>• Process refinement</li>
              </ul>
            </div>

            <div className="bg-data-gray border border-grid-gray p-6">
              <div className="font-mono text-xs text-signal-green mb-2">DAYS 61-90</div>
              <h4 className="font-body font-semibold mb-4">Full Deployment</h4>
              <ul className="text-sm text-steel-gray space-y-2">
                <li>• Production rollout</li>
                <li>• Full team training</li>
                <li>• Process documentation</li>
                <li>• Performance measurement</li>
                <li>• ROI validation</li>
                <li>• Optimization and scaling</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 bg-signal-green/10 border border-signal-green p-6">
            <h4 className="font-body font-semibold mb-4 text-signal-green">Success Metrics & KPIs</h4>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="font-mono text-2xl font-bold text-signal-green">80%</div>
                <div className="font-mono text-xs text-steel-gray">Time Reduction Target</div>
              </div>
              <div className="text-center">
                <div className="font-mono text-2xl font-bold text-signal-green">95%</div>
                <div className="font-mono text-xs text-steel-gray">Accuracy Improvement</div>
              </div>
              <div className="text-center">
                <div className="font-mono text-2xl font-bold text-signal-green">12mo</div>
                <div className="font-mono text-xs text-steel-gray">Maximum Payback</div>
              </div>
              <div className="text-center">
                <div className="font-mono text-2xl font-bold text-signal-green">90%</div>
                <div className="font-mono text-xs text-steel-gray">User Adoption Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
