import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.aifinancejournal.org"
  const now = new Date()
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/brand`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/foundations`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/foundations/colors`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/foundations/typography`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/components`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/platforms`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ]
}
