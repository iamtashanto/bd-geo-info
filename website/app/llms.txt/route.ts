import { auditUrl, snapshot } from '@/lib/datasets';
import { siteConfig } from '@/lib/metadata';
import { packages } from '@/lib/packages';

export const dynamic = 'force-static';

export function GET() {
  const base = siteConfig.url;
  const links = packages.map((entry) => `- [${entry.name}](${base}/packages#${entry.id}): \`${entry.install}\`. [${entry.registry}](${entry.url})`);
  const body = [
    '# bd-geo-info',
    '',
    '> Open-source Bangladesh geography and address data with English and Bangla labels. Local SDKs for JavaScript, Dart, Flutter, PHP, Python, and Go.',
    '',
    `Snapshot ${snapshot.data_release}, audited ${snapshot.audited_on}. The 610 subdistrict lookup records include 503 official upazilas. Postal entries represent four-digit codes. Named places include GeoNames data that requires attribution.`,
    '',
    '## Documentation and data',
    '',
    `- [Documentation](${base}/docs/introduction): Data model and JavaScript usage.`,
    `- [API reference](${base}/api-reference): Administrative, search, and address functions.`,
    `- [Postcode directory](${base}/postcodes): Search codes or browse by district.`,
    `- [Datasets](${base}/data): JSON downloads and coverage notes.`,
    `- [Data manifest](${base}/data/download/snapshot.json): Release counts and checksums.`,
    `- [Data audit](${auditUrl}): Methodology, sources, and unresolved cases.`,
    '',
    '## Packages',
    '',
    ...links,
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
