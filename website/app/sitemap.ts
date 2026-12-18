import type { MetadataRoute } from 'next';
import { docsNav } from '@/lib/docs-data';
import { siteConfig } from '@/lib/metadata';
import { postalDistricts } from '@/lib/postcodes';
import { snapshot } from '@/lib/datasets';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    '/', '/packages', '/data', '/postcodes', '/docs', '/api-reference',
    '/playground', '/explorer', '/examples', '/changelog', '/benchmarks',
    ...docsNav.flatMap(({ items }) => items.map(({ href }) => href)),
  ];
  return [
    ...pages.map((page) => ({ url: new URL(page, siteConfig.url).href })),
    ...postalDistricts.map(({ slug }) => ({
      url: `${siteConfig.url}/postcodes/${slug}`,
      lastModified: snapshot.audited_on,
    })),
  ];
}
