import { SignalWave } from "@/components/signal-wave"
import Link from "next/link"

export default function PodcastPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-16">
        <Link href="/platforms" className="text-steel-gray hover:text-ink-black mb-4 inline-block">
          ← Back to Platforms
        </Link>
        <h1 className="font-display font-bold text-5xl text-ink-black mb-4">Podcast Visual Identity</h1>
        <SignalWave className="w-64 mb-6" />
        <p className="text-xl text-steel-gray max-w-3xl">
          Complete visual system for aifw.fm podcast including cover art templates, episode variants, and audio branding
          guidelines.
        </p>
      </div>

      {/* Cover Art System */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Cover Art System</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Standard Cover */}
          <div className="text-center">
            <h3 className="font-headline text-xl font-semibold mb-4">Standard Weekly Briefing</h3>
            <div className="w-80 h-80 mx-auto bg-gradient-to-br from-authority-navy to-terminal-black text-paper-white flex flex-col justify-center items-center relative mb-4">
              {/* Waveform at top */}
              <div className="absolute top-6 left-6 right-6 h-8">
                <div
                  className="h-full bg-gradient-to-r from-signal-red via-transparent to-signal-red opacity-90"
                  style={{
                    backgroundImage: `repeating-linear-gradient(90deg, #C41E3A 0px, #C41E3A 4px, transparent 4px, transparent 8px, #C41E3A 8px, #C41E3A 12px, transparent 12px, transparent 20px)`,
                  }}
                ></div>
              </div>

              {/* Logo */}
              <div className="font-body text-6xl font-bold mb-3">
                A<span className="text-signal-red">i</span>FW
              </div>
              <div className="font-mono text-sm opacity-80 mb-6 tracking-wider">AI FINANCE WEEKLY</div>

              {/* Episode info */}
              <div className="absolute bottom-6 font-mono text-xs opacity-60">AIFW.FM</div>
            </div>
            <p className="text-sm text-steel-gray">Default cover for weekly intelligence briefings</p>
          </div>

          {/* Breaking Analysis Cover */}
          <div className="text-center">
            <h3 className="font-headline text-xl font-semibold mb-4">Breaking Analysis</h3>
            <div className="w-80 h-80 mx-auto bg-gradient-to-br from-signal-red to-terminal-black text-paper-white flex flex-col justify-center items-center relative mb-4">
              {/* Urgent waveform */}
              <div className="absolute top-6 left-6 right-6 h-8">
                <div
                  className="h-full bg-gradient-to-r from-paper-white via-market-amber to-paper-white opacity-90"
                  style={{
                    backgroundImage: `repeating-linear-gradient(90deg, #FFFFFF 0px, #FFFFFF 2px, transparent 2px, transparent 4px, #B8860B 4px, #B8860B 6px, transparent 6px, transparent 10px)`,
                  }}
                ></div>
              </div>

              {/* Logo */}
              <div className="font-body text-6xl font-bold mb-3">
                A<span className="text-market-amber">i</span>FW
              </div>
              <div className="font-mono text-sm opacity-80 mb-2 tracking-wider">BREAKING ANALYSIS</div>
              <div className="font-mono text-xs opacity-60 mb-6">AI FINANCE WEEKLY</div>

              {/* Urgent indicator */}
              <div className="absolute bottom-6 font-mono text-xs bg-market-amber text-terminal-black px-2 py-1">
                URGENT SIGNAL
              </div>
            </div>
            <p className="text-sm text-steel-gray">High-priority episodes requiring immediate attention</p>
          </div>
        </div>

        <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
          <h3 className="font-headline text-xl font-semibold mb-6">Cover Art Specifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-body font-medium mb-4">Technical Requirements</h4>
              <ul className="font-mono text-sm text-steel-gray space-y-2">
                <li>Dimensions: 3000×3000px minimum</li>
                <li>Format: PNG or JPG</li>
                <li>Color Space: sRGB</li>
                <li>File Size: Under 500KB</li>
                <li>Resolution: 72 DPI minimum</li>
                <li>Aspect Ratio: 1:1 (square)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-body font-medium mb-4">Design Elements</h4>
              <ul className="text-sm text-steel-gray space-y-2">
                <li>
                  <strong>Background:</strong> Navy to black gradient
                </li>
                <li>
                  <strong>Logo:</strong> AiFW monogram, 60px font size
                </li>
                <li>
                  <strong>Waveform:</strong> Top 20% of cover area
                </li>
                <li>
                  <strong>Typography:</strong> System UI font stack
                </li>
                <li>
                  <strong>Domain:</strong> AIFW.FM in bottom corner
                </li>
                <li>
                  <strong>Contrast:</strong> Minimum 4.5:1 ratio
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-body font-medium mb-4">Platform Variants</h4>
              <ul className="text-sm text-steel-gray space-y-2">
                <li>
                  <strong>Apple Podcasts:</strong> 3000×3000px
                </li>
                <li>
                  <strong>Spotify:</strong> 640×640px minimum
                </li>
                <li>
                  <strong>Google Podcasts:</strong> 1400×1400px
                </li>
                <li>
                  <strong>YouTube:</strong> 1280×720px (16:9)
                </li>
                <li>
                  <strong>Social Media:</strong> 1080×1080px
                </li>
                <li>
                  <strong>Website:</strong> 400×400px display
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Episode Template Variants */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Episode Template Variants</h2>

        <div className="space-y-8">
          <div className="bg-newsprint-cream border border-shadow-gray p-8">
            <h3 className="font-headline text-xl font-semibold mb-6">Episode Types & Visual Treatment</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-body font-medium mb-4">Content Categories</h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-4 h-4 bg-authority-navy"></div>
                    <div>
                      <strong>Weekly Briefing:</strong> Standard navy gradient background
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-4 h-4 bg-signal-red"></div>
                    <div>
                      <strong>Breaking Analysis:</strong> Red gradient for urgent content
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-4 h-4 bg-market-amber"></div>
                    <div>
                      <strong>Deep Dive:</strong> Amber accent for extended analysis
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-4 h-4 bg-signal-green"></div>
                    <div>
                      <strong>Success Story:</strong> Green accent for validated ROI cases
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-body font-medium mb-4">Waveform Patterns</h4>
                <div className="space-y-4">
                  <div>
                    <div className="h-2 bg-gradient-to-r from-signal-red via-transparent to-signal-red mb-2"></div>
                    <div className="text-sm text-steel-gray">Standard: Red signal pattern</div>
                  </div>
                  <div>
                    <div className="h-2 bg-gradient-to-r from-market-amber via-transparent to-market-amber mb-2"></div>
                    <div className="text-sm text-steel-gray">Extended: Amber for longer episodes</div>
                  </div>
                  <div>
                    <div className="h-2 bg-gradient-to-r from-signal-green via-transparent to-signal-green mb-2"></div>
                    <div className="text-sm text-steel-gray">Success: Green for positive outcomes</div>
                  </div>
                  <div>
                    <div className="h-2 bg-gradient-to-r from-paper-white via-noise-gray to-paper-white mb-2"></div>
                    <div className="text-sm text-steel-gray">Guest: Dual-tone for interviews</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-terminal-black text-paper-white p-8 border-l-4 border-l-market-amber">
            <h3 className="font-headline text-xl font-semibold mb-4 text-paper-white">Audio Branding Guidelines</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-body font-medium mb-4 text-paper-white">Intro/Outro Standards</h4>
                <div className="font-mono text-sm space-y-2">
                  <div>→ 5-second signal detection sound</div>
                  <div>→ "AI Finance Weekly" voice announcement</div>
                  <div>→ "Signal, not noise" tagline</div>
                  <div>→ Episode confidence level stated</div>
                  <div>→ aifw.fm domain mention</div>
                </div>
              </div>
              <div>
                <h4 className="font-body font-medium mb-4 text-paper-white">Episode Format</h4>
                <div className="font-mono text-sm space-y-2">
                  <div>→ 5-10 minute target length</div>
                  <div>→ Signal strength announced upfront</div>
                  <div>→ Financial impact quantified</div>
                  <div>→ Action items clearly stated</div>
                  <div>→ Timeline for implementation given</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Distribution Guidelines */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl font-semibold text-authority-navy mb-8">Distribution Guidelines</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
            <h3 className="font-headline text-xl font-semibold mb-4">Platform Requirements</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-body font-medium mb-2">Apple Podcasts</h4>
                <ul className="text-sm text-steel-gray space-y-1">
                  <li>Category: Business → Investing</li>
                  <li>Language: English (US)</li>
                  <li>Explicit: No</li>
                  <li>Copyright: AI Finance Weekly</li>
                </ul>
              </div>
              <div>
                <h4 className="font-body font-medium mb-2">Spotify</h4>
                <ul className="text-sm text-steel-gray space-y-1">
                  <li>Category: Business & Finance</li>
                  <li>Tags: AI, Finance, CFO, Technology</li>
                  <li>Description: 4000 character limit</li>
                  <li>Trailer: 60-second maximum</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-data-white border border-grid-gray p-8 shadow-sm">
            <h3 className="font-headline text-xl font-semibold mb-4">SEO & Discovery</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-body font-medium mb-2">Episode Titles</h4>
                <ul className="text-sm text-steel-gray space-y-1">
                  <li>60 characters maximum</li>
                  <li>Include financial impact when possible</li>
                  <li>Use action-oriented language</li>
                  <li>Avoid hype words and jargon</li>
                </ul>
              </div>
              <div>
                <h4 className="font-body font-medium mb-2">Show Notes</h4>
                <ul className="text-sm text-steel-gray space-y-1">
                  <li>Signal confidence level</li>
                  <li>Key financial metrics</li>
                  <li>Action items with timelines</li>
                  <li>Links to aifinanceweekly.org</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
