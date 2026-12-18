import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AddressPreview } from '@/components/playground/address-preview';
import { snapshot } from '@/lib/datasets';

const counts = [
  ['Districts', snapshot.counts.districts],
  ['Official upazilas', snapshot.counts.official_upazilas],
  ['Postcodes', snapshot.counts.postal_codes],
  ['Named places', snapshot.counts.places],
] as const;

export function Hero() {
  return (
    <section className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-950 dark:text-white">Bangladesh address data and SDKs</h1>
          <p className="mt-5 max-w-xl text-lg text-slate-600 dark:text-slate-300 leading-relaxed">Find divisions, districts, upazilas, unions, postcodes, and named places. Build address forms with Bangla and English labels using offline packages for your stack.</p>
          <div className="flex flex-wrap gap-3 mt-7">
            <Link href="/packages" className="btn-primary">Install a package <ArrowRight aria-hidden="true" className="size-4" /></Link>
            <Link href="/postcodes" className="btn-secondary">Look up a postcode</Link>
          </div>
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
            {counts.map(([label, count]) => (
              <div key={label}>
                <dt className="text-sm text-slate-600 dark:text-slate-400">{label}</dt>
                <dd className="text-xl font-semibold tabular-nums mt-1">{count.toLocaleString('en-BD')}</dd>
              </div>
            ))}
          </dl>
        </div>
        <AddressPreview />
      </div>
    </section>
  );
}
