"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { cn } from "@/lib/utils"

interface ColorSwatchProps {
  name: string
  hex: string
  rgb: string
  cmyk?: string
  pantone?: string
  description: string
  className?: string
}

export function ColorSwatch({ name, hex, rgb, cmyk, pantone, description, className }: ColorSwatchProps) {
  const [copiedValue, setCopiedValue] = useState<string | null>(null)

  const copyToClipboard = async (value: string, type: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedValue(`${type}: ${value}`)
      setTimeout(() => setCopiedValue(null), 2000)
    } catch (err) {
      console.error("Failed to copy: ", err)
    }
  }

  return (
    <div className={cn("rounded-lg overflow-hidden shadow-lg", className)}>
      <div className="h-32 w-full" style={{ backgroundColor: hex }} />
      <div className="bg-paper-white p-6">
        <h3 className="font-headline font-semibold text-lg mb-3">{name}</h3>

        <div className="space-y-2 mb-4">
          <button
            onClick={() => copyToClipboard(hex, "HEX")}
            className="flex items-center justify-between w-full p-2 rounded bg-data-gray hover:bg-shadow-gray transition-colors font-mono text-sm"
          >
            <span>HEX: {hex}</span>
            {copiedValue === `HEX: ${hex}` ? (
              <Check className="w-4 h-4 text-signal-green" />
            ) : (
              <Copy className="w-4 h-4 text-steel-gray" />
            )}
          </button>

          <button
            onClick={() => copyToClipboard(rgb, "RGB")}
            className="flex items-center justify-between w-full p-2 rounded bg-data-gray hover:bg-shadow-gray transition-colors font-mono text-sm"
          >
            <span>RGB: {rgb}</span>
            {copiedValue === `RGB: ${rgb}` ? (
              <Check className="w-4 h-4 text-signal-green" />
            ) : (
              <Copy className="w-4 h-4 text-steel-gray" />
            )}
          </button>

          {cmyk && (
            <button
              onClick={() => copyToClipboard(cmyk, "CMYK")}
              className="flex items-center justify-between w-full p-2 rounded bg-data-gray hover:bg-shadow-gray transition-colors font-mono text-sm"
            >
              <span>CMYK: {cmyk}</span>
              {copiedValue === `CMYK: ${cmyk}` ? (
                <Check className="w-4 h-4 text-signal-green" />
              ) : (
                <Copy className="w-4 h-4 text-steel-gray" />
              )}
            </button>
          )}

          {pantone && (
            <button
              onClick={() => copyToClipboard(pantone, "Pantone")}
              className="flex items-center justify-between w-full p-2 rounded bg-data-gray hover:bg-shadow-gray transition-colors font-mono text-sm"
            >
              <span>Pantone: {pantone}</span>
              {copiedValue === `Pantone: ${pantone}` ? (
                <Check className="w-4 h-4 text-signal-green" />
              ) : (
                <Copy className="w-4 h-4 text-steel-gray" />
              )}
            </button>
          )}
        </div>

        <p className="text-sm text-steel-gray leading-relaxed">{description}</p>

        {copiedValue && (
          <div className="mt-3 p-2 bg-signal-green/10 border border-signal-green/20 rounded text-signal-green text-sm font-mono">
            Copied: {copiedValue}
          </div>
        )}
      </div>
    </div>
  )
}
