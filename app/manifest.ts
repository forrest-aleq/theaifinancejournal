import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AI Finance Journal",
    short_name: "AIFJ",
    description: "Design tokens, brand, and editorial components for website and app parity.",
    start_url: "/",
    display: "standalone",
    background_color: "#1a1a2e",
    theme_color: "#1a1a2e",
    icons: [
      {
        src: "/brand/aifj-monogram.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/brand/aifj-monogram.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      }
    ],
  }
}
