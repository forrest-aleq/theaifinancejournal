import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Source_Serif_4 } from "next/font/google"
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

export const metadata: Metadata = {
  title: "AI Finance Weekly Design System",
  description: "Signal Detection Intelligence Platform - Complete Brand Guidelines",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${sourceSerif4.variable}`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=GT+America:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-paper-white text-ink-black font-body">
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  )
}
