import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://ayush.cooking/',
      lastModified: new Date('2026-12-19'),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
