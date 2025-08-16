import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Source_Serif_4, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/navigation"

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
})

const sourceSerif4 = Source_Serif_4({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-headline",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "AI Finance Journal — Reference System",
  description: "Design tokens, brand, and editorial components for website and app parity.",
  generator: "v0.dev",
  metadataBase: new URL("https://www.aifinancejournal.org"),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${sourceSerif4.variable} ${jetbrainsMono.variable}`}>
      <body className="font-body">
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  )
}
