import Explorer from './explorer';
import { createMetadata } from '@/lib/metadata';

export const metadata = createMetadata({
  title: 'Bangladesh geographic explorer',
  description: 'Browse Bangladesh divisions, districts, upazilas and unions in English and Bangla, and copy administrative IDs.',
  path: '/explorer',
});

export default function ExplorerPage() {
  return <Explorer />;
}
