import Link from 'next/link';
import { notFound } from 'next/navigation';
import { postalDistricts, postalOffices } from '@/lib/postcodes';
import { createMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ district: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return postalDistricts.map(({ slug }) => ({ district: slug }));
}

export async function generateMetadata({ params }: Props) {
  const { district } = await params;
  const area = postalDistricts.find(({ slug }) => slug === district);
  if (!area) notFound();
  return createMetadata({
    title: `${area.displayName} postcodes and post offices`,
    description: `Browse four-digit postal codes in ${area.displayName} (${area.bn_name}), Bangladesh, with representative post offices and upazila or postal area names.`,
    path: `/postcodes/${area.slug}`,
  });
}

export default async function DistrictPostcodesPage({ params }: Props) {
  const { district } = await params;
  const area = postalDistricts.find(({ slug }) => slug === district);
  if (!area) notFound();
  const offices = postalOffices.filter((office) => office.district_id === area.id);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <Link className="text-sm underline" href="/postcodes">All Bangladesh postcodes</Link>
      <h1 className="mt-4 text-4xl font-bold tracking-tight">{area.displayName} postcodes</h1>
      <p className="my-5 text-slate-600 dark:text-slate-400"><span lang="bn">{area.bn_name}</span> · {offices.length} four-digit postcodes in the current <Link className="underline" href="/data">data snapshot</Link>.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <caption className="sr-only">Postcodes in {area.displayName} district</caption>
          <thead className="bg-slate-100 dark:bg-slate-800">
            <tr>{['Postcode', 'Representative post office', 'Upazila or postal area'].map((label) => <th key={label} scope="col" className="p-3">{label}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {offices.map((office) => (
              <tr key={office.postCode}>
                <th scope="row" className="p-3 tabular-nums">{office.postCode}</th>
                <td className="p-3">{office.postOffice}</td>
                <td className="p-3">{office.upazila}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
