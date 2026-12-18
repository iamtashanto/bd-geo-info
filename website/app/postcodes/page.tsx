import Link from 'next/link';
import { PostcodeSearch } from './postcode-search';
import { postalDistricts, postalDivisions, postalOffices } from '@/lib/postcodes';
import { createMetadata } from '@/lib/metadata';
import { snapshot } from '@/lib/datasets';

export const metadata = createMetadata({
  title: 'Bangladesh postcode lookup and district directory',
  description: 'Find Bangladesh postal codes by four-digit code, post office name, upazila, or district. Search English or Bangla and browse all 64 districts.',
  path: '/postcodes',
});

const districts = Object.fromEntries(postalDistricts.map(({ id, name, displayName, bn_name, slug }) => [id, { name, displayName, bn_name, slug }]));

export default function PostcodesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-4xl font-bold tracking-tight">Bangladesh postcode lookup</h1>
      <p className="mt-4 max-w-3xl text-slate-600 dark:text-slate-400">Search {snapshot.counts.postal_codes.toLocaleString('en-BD')} four-digit codes using English or Bangla digits, or browse by district. Each code lists a representative post office.</p>
      <PostcodeSearch offices={postalOffices} districts={districts} />
      <h2 className="text-2xl font-semibold mt-12">Browse by division and district</h2>
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4 mt-5">
        {postalDivisions.map((division) => (
          <section key={division.id}>
            <h3 className="mb-2 font-semibold">{division.name} <span className="text-sm text-slate-600 dark:text-slate-400" lang="bn">{division.bn_name}</span></h3>
            <ul className="space-y-1">
              {postalDistricts.filter((district) => district.division_id === division.id).map((district) => (
                <li key={district.id}><Link className="underline text-sm text-indigo-700 dark:text-indigo-300" href={`/postcodes/${district.slug}`}>{district.displayName} <span lang="bn">{district.bn_name}</span></Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-8 text-sm"><Link href="/data" className="underline">Download the postcode dataset and view the sources</Link></p>
    </div>
  );
}
