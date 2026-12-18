import Link from 'next/link';
import { Download } from 'lucide-react';
import { JsonLd } from '@/components/ui/json-ld';
import { auditUrl, datasetFiles, snapshot } from '@/lib/datasets';
import { createMetadata, siteConfig } from '@/lib/metadata';

export const metadata = createMetadata({
  title: 'Bangladesh datasets and JSON downloads',
  description: 'Download the audited Bangladesh divisions, districts, upazilas, unions, postcodes, and named places. Read the source, coverage, attribution and checksum manifest.',
  path: '/data',
});

export default function DataPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <JsonLd data={{
        '@type': 'Dataset',
        name: 'bd-geo-info Bangladesh address and named-place datasets',
        description: metadata.description,
        url: `${siteConfig.url}/data`,
        version: snapshot.data_release,
        dateModified: snapshot.audited_on,
        spatialCoverage: { '@type': 'Place', name: 'Bangladesh' },
        inLanguage: ['en', 'bn'],
        creator: { '@type': 'Person', name: 'TA Shanto', url: 'https://tashanto.com' },
        citation: auditUrl,
        identifier: `bd-geo-info-data-${snapshot.data_release}`,
        distribution: datasetFiles.map(({ file, title }) => ({
          '@type': 'DataDownload', name: title, encodingFormat: 'application/json',
          contentUrl: `${siteConfig.url}/data/download/${file}`,
        })),
      }} />
      <h1 className="text-4xl font-bold tracking-tight">Bangladesh datasets</h1>
      <p className="mt-4 max-w-3xl text-slate-600 dark:text-slate-400">Download the JSON used by all six SDKs. The snapshot version is {snapshot.data_release} and the audit date is <time dateTime={snapshot.audited_on}>{snapshot.audited_on}</time>.</p>
      <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium">
        <a className="underline" href="/data/download/snapshot.json">Manifest and SHA-256 checksums</a>
        <a className="underline" href={auditUrl}>Audit report and source links</a>
        <Link className="underline" href="/packages">SDKs and install commands</Link>
      </div>
      <ul className="divide-y divide-slate-200 dark:divide-slate-800 mt-8 border-y border-slate-200 dark:border-slate-800">
        {datasetFiles.map(({ file, title, count, description }) => (
          <li key={file} className="flex flex-wrap justify-between items-center gap-3 py-5">
            <div>
              <h2 className="font-semibold">{title} <span className="ml-2 text-sm font-normal tabular-nums text-slate-600 dark:text-slate-400">{count.toLocaleString('en-BD')}</span></h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{description}</p>
            </div>
            <a href={`/data/download/${file}`} className="inline-flex items-center gap-2 text-sm text-indigo-700 dark:text-indigo-300 underline" aria-label={`Download ${title} JSON`}>
              <Download aria-hidden="true" className="size-4" /> JSON
            </a>
          </li>
        ))}
      </ul>
      <section className="prose-custom mt-8">
        <h2>Coverage and attribution</h2>
        <p>The subdistrict lookup includes {snapshot.counts.official_upazilas} official upazilas as well as metropolitan and legacy lookup entries. Postal rows represent individual codes. Named-place points are a gazetteer and include transliterated labels. Use administrative IDs as stable keys across packages.</p>
        <p>Sources include the Bangladesh National Portal, government gazettes, Bangladesh Post, GeoNames, and BBS/OCHA boundary data. Package code uses the MIT license. Credit <a href="https://www.geonames.org/">GeoNames</a> under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> when displaying its places. The <a href={auditUrl}>audit report</a> describes individual sources, limitations and the unresolved records.</p>
        <h2>Citing the dataset</h2>
        <p>TA Shanto. <cite>bd-geo-info Bangladesh address and named-place datasets</cite>. Snapshot {snapshot.data_release}, audited {snapshot.audited_on}. <a href={`${siteConfig.url}/data`}>{siteConfig.url}/data</a>.</p>
      </section>
    </div>
  );
}
