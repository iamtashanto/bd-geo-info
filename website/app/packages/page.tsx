import Link from 'next/link';
import { CodeBlock } from '@/components/docs/code-block';
import { JsonLd } from '@/components/ui/json-ld';
import { packages } from '@/lib/packages';
import { createMetadata, siteConfig } from '@/lib/metadata';

export const metadata = createMetadata({
  title: 'Packages for JavaScript, Dart, Flutter, PHP, Python and Go',
  description: 'Choose an official bd-geo-info SDK. Find installation commands, Bangla search examples, source repositories, and package registry links.',
  path: '/packages',
});

export default function PackagesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <JsonLd data={{
        '@type': 'CollectionPage', url: `${siteConfig.url}/packages`, name: 'bd-geo-info packages',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: packages.map((entry, index) => ({
            '@type': 'ListItem', position: index + 1,
            item: { '@type': 'SoftwareSourceCode', name: entry.package, description: entry.description, codeRepository: entry.source, url: entry.url, version: entry.version },
          })),
        },
      }} />
      <h1 className="text-4xl font-bold tracking-tight">Developer packages</h1>
      <p className="mt-4 max-w-3xl text-slate-600 dark:text-slate-400">All six packages use the same <Link className="underline" href="/data">audited Bangladesh data</Link>. The core lookups work offline. Use React, Flutter, or Blade components when you need a ready-made address form.</p>
      <ul className="mt-8 grid gap-5 md:grid-cols-2">
        {packages.map((entry) => (
          <li key={entry.id} id={entry.id} className="min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 p-5 scroll-mt-24">
            <h2 className="text-xl font-semibold">{entry.name}</h2>
            <p className="mt-2 mb-4 text-sm text-slate-600 dark:text-slate-400">{entry.description}</p>
            <CodeBlock code={entry.install} language="bash" />
            <details className="mt-4">
              <summary className="cursor-pointer font-medium text-sm">Quick example</summary>
              <div className="mt-2"><CodeBlock code={entry.example} language={entry.id === 'flutter' ? 'dart' : entry.id} /></div>
            </details>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
              <a href={entry.url} className="text-indigo-700 dark:text-indigo-300 underline">{entry.registry} · v{entry.version}</a>
              <a href={entry.source} className="text-indigo-700 dark:text-indigo-300 underline">Source and documentation</a>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-slate-600 dark:text-slate-400">The Dart and Flutter packages are published under <a className="underline" href="https://pub.dev/publishers/tashanto.com">tashanto.com on pub.dev</a>. For other languages and data pipelines, use the <Link href="/data" className="underline">JSON downloads</Link>.</p>
    </div>
  );
}
