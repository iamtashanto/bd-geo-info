import Link from 'next/link';
import { Hero } from '@/components/home/hero';
import { JsonLd } from '@/components/ui/json-ld';
import { createMetadata, siteConfig } from '@/lib/metadata';
import { packages } from '@/lib/packages';

export const metadata = createMetadata({ title: 'Bangladesh address data and SDKs', path: '/' });

export default function HomePage() {
  return (
    <>
      <JsonLd data={{ '@type': 'WebSite', name: siteConfig.name, url: siteConfig.url, description: siteConfig.description, inLanguage: 'en' }} />
      <Hero />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold tracking-tight">Choose your package</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((entry) => (
            <li key={entry.id} className="rounded-xl border border-slate-200 dark:border-slate-800 p-5">
              <Link href={`/packages#${entry.id}`} className="font-semibold underline underline-offset-4">{entry.name}</Link>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 mt-2">{entry.description}</p>
              <a href={entry.url} className="inline-block mt-3 text-sm underline text-indigo-700 dark:text-indigo-300">{entry.registry} <span className="sr-only"> · {entry.name}</span></a>
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-slate-50 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid gap-6 md:grid-cols-3">
          <div>
            <h2 className="text-lg font-semibold"><Link className="underline underline-offset-4" href="/postcodes">Find a postcode</Link></h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Search by code or office, or browse postal codes for all 64 districts.</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold"><Link className="underline underline-offset-4" href="/data">Download the data</Link></h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Get the six JSON files with their checksums, sources, and coverage notes.</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold"><Link className="underline underline-offset-4" href="/playground">Try the address form</Link></h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Select administrative areas, switch to Bangla, and inspect the values you can save.</p>
          </div>
        </div>
      </section>
    </>
  );
}
