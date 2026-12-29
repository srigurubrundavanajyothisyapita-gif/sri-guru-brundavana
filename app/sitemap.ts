import { paths, url, languages } from '@/lib/seo'
import type { MetadataRoute } from 'next'
import { locales } from '@/lib/business'
export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((l) =>
    paths.map((path) => ({ url: url(path, l), alternates: { languages: languages(path) } })),
  )
}
