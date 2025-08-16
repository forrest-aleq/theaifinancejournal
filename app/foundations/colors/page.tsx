import React from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CopyCode } from "@/components/copy-code"

/**
 * ColorsReference renders live token snippets for multiple platforms with copy buttons.
 */
export default function ColorsReference(): React.ReactElement {
  const cssVars = `:root {
  --ink-black: #0a0a0a;
  --signal-red: #c41e3a;
  --authority-navy: #1a1a2e;
  --newsprint-cream: #faf8f3;
  --paper-white: #ffffff;
  --grid-gray: #e1e5e9;
  --terminal-black: #0f1419;
  --market-amber: #b8860b;
  --steel-gray: #4a5568;
  --shadow-gray: #e2e8f0;
  --noise-gray: #64748b;
  --signal-green: #059669;
}`

  const iosSwift = `enum AIFJColor {
  static let inkBlack = "#0a0a0a"
  static let signalRed = "#c41e3a"
  static let authorityNavy = "#1a1a2e"
  static let newsprintCream = "#faf8f3"
  static let paperWhite = "#ffffff"
  static let gridGray = "#e1e5e9"
  static let terminalBlack = "#0f1419"
  static let marketAmber = "#b8860b"
  static let steelGray = "#4a5568"
  static let shadowGray = "#e2e8f0"
  static let noiseGray = "#64748b"
  static let signalGreen = "#059669"
}`

  const androidXml = `<resources>
  <color name="ink_black">#0a0a0a</color>
  <color name="signal_red">#c41e3a</color>
  <color name="authority_navy">#1a1a2e</color>
  <color name="newsprint_cream">#faf8f3</color>
  <color name="paper_white">#ffffff</color>
  <color name="grid_gray">#e1e5e9</color>
  <color name="terminal_black">#0f1419</color>
  <color name="market_amber">#b8860b</color>
  <color name="steel_gray">#4a5568</color>
  <color name="shadow_gray">#e2e8f0</color>
  <color name="noise_gray">#64748b</color>
  <color name="signal_green">#059669</color>
</resources>`

  const rnJson = `{
  "colors": {
    "inkBlack": "#0a0a0a",
    "signalRed": "#c41e3a",
    "authorityNavy": "#1a1a2e",
    "newsprintCream": "#faf8f3",
    "paperWhite": "#ffffff",
    "gridGray": "#e1e5e9",
    "terminalBlack": "#0f1419",
    "marketAmber": "#b8860b",
    "steelGray": "#4a5568",
    "shadowGray": "#e2e8f0",
    "noiseGray": "#64748b",
    "signalGreen": "#059669"
  }
}`

  return (
    <div className="container-custom">
      <div className="section-spacing">
        <h1 className="text-display mb-3">Colors — Cross‑Platform Tokens</h1>
        <p className="text-steel-gray max-w-3xl">These snippets mirror tokens in <code>app/globals.css</code>. Update there to change the source of truth.</p>
      </div>

      <Tabs defaultValue="web" className="section-spacing">
        <TabsList>
          <TabsTrigger value="web">Web (CSS)</TabsTrigger>
          <TabsTrigger value="ios">iOS (Swift)</TabsTrigger>
          <TabsTrigger value="android">Android (XML)</TabsTrigger>
          <TabsTrigger value="rn">React Native (JSON)</TabsTrigger>
        </TabsList>
        <TabsContent value="web">
          <CopyCode code={cssVars} language="css" />
        </TabsContent>
        <TabsContent value="ios">
          <CopyCode code={iosSwift} language="swift" />
        </TabsContent>
        <TabsContent value="android">
          <CopyCode code={androidXml} language="xml" />
        </TabsContent>
        <TabsContent value="rn">
          <CopyCode code={rnJson} language="json" />
        </TabsContent>
      </Tabs>

      <div className="text-sm text-steel-gray max-w-3xl">
        <p className="mb-2"><strong className="text-ink-black">Red usage:</strong> reserve <code>signal-red</code> for CTAs/alerts; prefer navy/neutral for structure.</p>
        <p>Dark mode should invert surfaces (cream/white) while maintaining restrained accent usage.</p>
      </div>
    </div>
  )
}
