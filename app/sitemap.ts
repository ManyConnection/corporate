import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  // Only canonical, indexable pages; form helpers and success pages are excluded.
  return ['/', '/privacy-policy', '/analytics-privacy', '/futari-gohan/privacy-policy', '/futari-gohan/support', '/futari-gohan/terms', '/gabutto-yakyu/privacy-policy', '/before-after-record/privacy-policy', '/before-after-record/support'].map((path) => ({
    url: new URL(path, 'https://manyconnection.co.jp').href,
  }))
}
