import { SignalBars } from "@/components/signal-bars"
import { SignalWave } from "@/components/signal-wave"
import { ColorSwatch } from "@/components/color-swatch"

export default function ContentStandardsPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-16">
        <h1 className="font-display font-bold text-5xl text-ink-black mb-4">Content Standards</h1>
        <SignalWave className="w-64 mb-6" />
        <p className="text-xl text-steel-gray max-w-3xl">
          Editorial voice, data visualization standards, photography guidelines, and content templates for consistent
          brand execution.
        </p>
      </div>

      {/* Editorial Voice & Tone */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Editorial Voice & Tone</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-newsprint-cream border border-shadow-gray p-8">
            <h3 className="font-headline text-xl font-semibold text-ink-black mb-4">Brand Voice Characteristics</h3>
            <ul className="space-y-3">
              <li>
                <strong>Authoritative:</strong> Confident analysis backed by data and research
              </li>
              <li>
                <strong>Direct:</strong> Clear, concise communication without unnecessary jargon
              </li>
              <li>
                <strong>Intelligence-focused:</strong> Signal detection over noise amplification
              </li>
              <li>
                <strong>Professional:</strong> CFO-level discourse and business impact focus
              </li>
              <li>
                <strong>Practical:</strong> Actionable insights over theoretical discussions
              </li>
            </ul>
          </div>

          <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
            <h3 className="font-headline text-xl font-semibold text-ink-black mb-4">Tone Guidelines</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-body font-semibold text-authority-navy">Newsletter Tone</h4>
                <p className="text-sm text-steel-gray">
                  Intelligence briefing style • Urgent when warranted • Data-driven conclusions
                </p>
              </div>
              <div>
                <h4 className="font-body font-semibold text-authority-navy">Social Media Tone</h4>
                <p className="text-sm text-steel-gray">
                  Professional but accessible • Thought leadership • Industry conversation starter
                </p>
              </div>
              <div>
                <h4 className="font-body font-semibold text-authority-navy">Podcast Tone</h4>
                <p className="text-sm text-steel-gray">
                  Conversational expertise • Quick insights • Executive briefing style
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-terminal-black text-paper-white p-8">
          <div className="font-mono text-xs text-market-amber mb-4 uppercase">Editorial Standards</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
            <div>
              <div className="font-semibold mb-3">ALWAYS USE:</div>
              <div className="space-y-1">
                <div>→ "Signal detection" over "trend analysis"</div>
                <div>→ "Intelligence" over "information"</div>
                <div>→ "CFO" over "Chief Financial Officer"</div>
                <div>→ "Finance teams" over "financial departments"</div>
                <div>→ "Passes litmus test" for high-value content</div>
              </div>
            </div>

            <div>
              <div className="font-semibold mb-3">AVOID:</div>
              <div className="space-y-1">
                <div>→ Buzzwords without substance</div>
                <div>→ "Revolutionary" or "game-changing"</div>
                <div>→ Speculation without data backing</div>
                <div>→ Generic AI commentary</div>
                <div>→ Academic jargon</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Data Visualization Standards */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Data Visualization Standards</h2>

        <div className="bg-data-gray p-8 border border-grid-gray mb-8">
          <h3 className="font-headline text-xl font-semibold text-ink-black mb-6">Chart Design Principles</h3>

          <div className="bg-data-white border border-grid-gray p-6 mb-6 bg-grid-pattern">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-headline font-semibold">AI Budget Growth by Quarter</h4>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-steel-gray">CONFIDENCE:</span>
                <SignalBars strength={5} />
                <span className="font-mono text-xs text-steel-gray">HIGH</span>
              </div>
            </div>

            <div className="h-32 relative border-l-2 border-b-2 border-terminal-black mb-4">
              <div
                className="absolute bottom-0 left-0 right-0 h-1 bg-signal-red"
                style={{ clipPath: "polygon(0% 100%, 25% 70%, 50% 85%, 75% 40%, 100% 30%)" }}
              ></div>
            </div>

            <div className="font-mono text-xs text-steel-gray text-center">
              CONFIDENCE: HIGH • SOURCE: AIFW SURVEY 2025
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-body font-semibold mb-4">Visual Standards</h4>
              <ul className="space-y-2 text-sm text-steel-gray">
                <li>
                  <strong>Grid backgrounds:</strong> Always use 20px grid pattern for data charts
                </li>
                <li>
                  <strong>Signal indicators:</strong> Include confidence bars on all analysis
                </li>
                <li>
                  <strong>Color usage:</strong> Signal Red for key metrics and highlights only
                </li>
                <li>
                  <strong>Source attribution:</strong> Always include data source and confidence level
                </li>
                <li>
                  <strong>Typography:</strong> JetBrains Mono for all data labels and numbers
                </li>
                <li>
                  <strong>Spacing:</strong> Consistent 8px grid system for all elements
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-body font-semibold mb-4">Chart Types & Usage</h4>
              <ul className="space-y-2 text-sm text-steel-gray">
                <li>
                  <strong>Line charts:</strong> Trend analysis over time periods
                </li>
                <li>
                  <strong>Bar charts:</strong> Comparative data and rankings
                </li>
                <li>
                  <strong>Signal strength bars:</strong> Confidence and reliability indicators
                </li>
                <li>
                  <strong>Heat maps:</strong> Complex multi-variable analysis
                </li>
                <li>
                  <strong>Scatter plots:</strong> Correlation and relationship data
                </li>
                <li>
                  <strong>Avoid:</strong> 3D charts, excessive decoration, unclear legends
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
          <h3 className="font-headline text-xl font-semibold text-ink-black mb-6">Color Usage in Data Visualization</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <ColorSwatch color="var(--signal-red)" />
              <div className="font-mono text-xs mt-2">Signal Red</div>
              <div className="text-xs text-steel-gray">Key metrics, alerts</div>
            </div>
            <div className="text-center">
              <ColorSwatch color="var(--authority-navy)" />
              <div className="font-mono text-xs mt-2">Authority Navy</div>
              <div className="text-xs text-steel-gray">Primary data series</div>
            </div>
            <div className="text-center">
              <ColorSwatch color="var(--market-amber)" />
              <div className="font-mono text-xs mt-2">Market Amber</div>
              <div className="text-xs text-steel-gray">Warning indicators</div>
            </div>
            <div className="text-center">
              <ColorSwatch color="var(--steel-gray)" />
              <div className="font-mono text-xs mt-2">Steel Gray</div>
              <div className="text-xs text-steel-gray">Secondary data, labels</div>
            </div>
          </div>
        </div>
      </section>

      {/* Photography & Imagery Guidelines */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">
          Photography & Imagery Guidelines
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-newsprint-cream border border-shadow-gray p-8">
            <h3 className="font-headline text-xl font-semibold text-ink-black mb-4">Photography Style</h3>
            <ul className="space-y-3 text-steel-gray">
              <li>
                <strong>Professional environments:</strong> Modern offices, conference rooms, executive settings
              </li>
              <li>
                <strong>Technology focus:</strong> Clean, modern devices and interfaces
              </li>
              <li>
                <strong>Human element:</strong> Finance professionals in natural work environments
              </li>
              <li>
                <strong>Lighting:</strong> Natural light preferred, clean and bright
              </li>
              <li>
                <strong>Composition:</strong> Clean lines, minimal distractions
              </li>
            </ul>

            <h4 className="font-body font-semibold mt-6 mb-3">Avoid</h4>
            <ul className="space-y-2 text-sm text-steel-gray">
              <li>• Stock photo clichés (handshakes, pointing at charts)</li>
              <li>• Overly staged or artificial scenarios</li>
              <li>• Busy backgrounds or cluttered environments</li>
              <li>• Outdated technology or interfaces</li>
            </ul>
          </div>

          <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
            <h3 className="font-headline text-xl font-semibold text-ink-black mb-4">Image Specifications</h3>

            <h4 className="font-body font-semibold mb-3">Social Media Sizing</h4>
            <div className="font-mono text-sm text-steel-gray space-y-2 mb-6">
              <div>
                <strong>LinkedIn Posts:</strong> 1200×1200px (square), 1200×627px (landscape)
              </div>
              <div>
                <strong>Twitter Posts:</strong> 1200×675px (16:9), 1080×1080px (square)
              </div>
              <div>
                <strong>Instagram Posts:</strong> 1080×1080px (square), 1080×1350px (portrait)
              </div>
              <div>
                <strong>Instagram Stories:</strong> 1080×1920px (9:16)
              </div>
            </div>

            <h4 className="font-body font-semibold mb-3">Newsletter & Web</h4>
            <div className="font-mono text-sm text-steel-gray space-y-2">
              <div>
                <strong>Header images:</strong> 1200×400px
              </div>
              <div>
                <strong>Inline images:</strong> 800×600px maximum
              </div>
              <div>
                <strong>Thumbnails:</strong> 300×200px
              </div>
              <div>
                <strong>Format:</strong> JPG for photos, PNG for graphics with transparency
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Templates */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Content Templates</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
            <h3 className="font-headline text-xl font-semibold text-ink-black mb-4">Newsletter Templates</h3>

            <h4 className="font-body font-semibold mb-3">Intelligence Briefing Structure</h4>
            <div className="bg-newsprint-cream border border-shadow-gray p-4 mb-4">
              <div className="font-mono text-xs text-steel-gray mb-2">TEMPLATE STRUCTURE</div>
              <div className="space-y-2 text-sm">
                <div>1. Signal Detection Header</div>
                <div>2. Executive Summary (2-3 sentences)</div>
                <div>3. Key Financial Implications</div>
                <div>4. Action Required Section (if applicable)</div>
                <div>5. Supporting Data/Analysis</div>
                <div>6. Source Attribution</div>
              </div>
            </div>

            <h4 className="font-body font-semibold mb-3">Subject Line Templates</h4>
            <ul className="space-y-2 text-sm text-steel-gray">
              <li>• "CFO Alert: [Specific Impact]"</li>
              <li>• "Signal Detected: [Key Development]"</li>
              <li>• "Action Required: [Deadline/Urgency]"</li>
              <li>• "Intelligence Brief: [Topic] Impact Analysis"</li>
            </ul>
          </div>

          <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
            <h3 className="font-headline text-xl font-semibold text-ink-black mb-4">Social Media Templates</h3>

            <h4 className="font-body font-semibold mb-3">LinkedIn Post Structure</h4>
            <div className="bg-newsprint-cream border border-shadow-gray p-4 mb-4">
              <div className="font-mono text-xs text-steel-gray mb-2">LINKEDIN TEMPLATE</div>
              <div className="space-y-2 text-sm">
                <div>1. Hook/Signal Badge</div>
                <div>2. Key Insight (bold statement)</div>
                <div>3. Supporting Evidence (2-3 points)</div>
                <div>4. Call to Action/Question</div>
                <div>5. Relevant Hashtags (5-7 max)</div>
              </div>
            </div>

            <h4 className="font-body font-semibold mb-3">Twitter Thread Structure</h4>
            <div className="bg-newsprint-cream border border-shadow-gray p-4">
              <div className="font-mono text-xs text-steel-gray mb-2">TWITTER THREAD</div>
              <div className="space-y-2 text-sm">
                <div>1. Hook tweet with thread indicator</div>
                <div>2. Context/Background (1-2 tweets)</div>
                <div>3. Key points (1 per tweet)</div>
                <div>4. Conclusion/Action (final tweet)</div>
                <div>5. Hashtags only on first and last tweets</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Control */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">
          Quality Control & Review Process
        </h2>

        <div className="bg-terminal-black text-paper-white p-8">
          <div className="font-mono text-xs text-market-amber mb-4 uppercase">Content Review Checklist</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
            <div>
              <div className="font-semibold mb-3">EDITORIAL REVIEW:</div>
              <div className="space-y-1">
                <div>□ Passes "finance impact" litmus test</div>
                <div>□ Data sources verified and cited</div>
                <div>□ Voice and tone consistent with brand</div>
                <div>□ No jargon without explanation</div>
                <div>□ Clear call-to-action where appropriate</div>
                <div>□ Spelling and grammar checked</div>
              </div>
            </div>

            <div>
              <div className="font-semibold mb-3">VISUAL REVIEW:</div>
              <div className="space-y-1">
                <div>□ Brand colors used correctly</div>
                <div>□ Typography hierarchy followed</div>
                <div>□ Images properly sized and optimized</div>
                <div>□ Signal elements included where relevant</div>
                <div>□ Grid system maintained</div>
                <div>□ Accessibility standards met</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
