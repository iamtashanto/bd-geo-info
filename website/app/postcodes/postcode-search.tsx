'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { PostalOffice } from '@/lib/postcodes';

function normalize(query: string) {
  return query.normalize('NFC').toLowerCase().trim().replace(/[০-৯]/g, (digit) => String('০১২৩৪৫৬৭৮৯'.indexOf(digit)));
}

type District = { displayName: string; name: string; bn_name: string; slug: string };
type Props = { offices: PostalOffice[]; districts: Record<string, District> };

export function PostcodeSearch({ offices, districts }: Props) {
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(20);
  const term = normalize(query);
  const matches = term ? offices.filter((office) => {
    if (/^[0-9]+$/.test(term)) return office.postCode.startsWith(term);
    const district = districts[office.district_id];
    const haystack = normalize([office.postOffice, office.upazila, district?.name, district?.displayName, district?.bn_name].join(' '));
    return term.split(/\s+/).every((word) => haystack.includes(word));
  }) : [];

  return (
    <div className="my-8 max-w-3xl">
      <label htmlFor="postal-search" className="block font-medium mb-2">Postcode, office or district</label>
      <input
        id="postal-search" type="search" value={query}
        placeholder="1205, New Market, or ঢাকা"
        onChange={(event) => { setQuery(event.target.value); setLimit(20); }}
        className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600"
      />
      {term && (
        <>
          <p className="my-4 text-sm text-slate-600 dark:text-slate-400" role="status">
            {matches.length ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'}` : 'No matching postcodes. Try an office name or browse by district.'}
          </p>
          <ul className="divide-y divide-slate-200 dark:divide-slate-800">
            {matches.slice(0, limit).map((office) => {
              const district = districts[office.district_id];
              return (
                <li key={office.postCode} className="flex gap-4 py-3 text-sm">
                  <strong className="tabular-nums">{office.postCode}</strong>
                  <span>{office.postOffice} · {office.upazila}{district && <> · <Link className="underline" href={`/postcodes/${district.slug}`}>{district.displayName}</Link></>}</span>
                </li>
              );
            })}
          </ul>
          {matches.length > limit && <button type="button" className="btn-secondary mt-4" onClick={() => setLimit(limit + 20)}>Show 20 more</button>}
        </>
      )}
    </div>
  );
}
