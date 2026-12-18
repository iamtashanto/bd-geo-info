import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { datasetFiles, snapshot } from '@/lib/datasets';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return [...datasetFiles.map(({ file }) => ({ file })), { file: 'snapshot.json' }];
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  if (file === 'snapshot.json') {
    return Response.json(snapshot, { headers: { 'Access-Control-Allow-Origin': '*' } });
  }
  const dataset = datasetFiles.find((entry) => entry.file === file);
  if (!dataset) return new Response('Dataset not found', { status: 404 });

  const content = await readFile(resolve(process.cwd(), '../src/data', dataset.file), 'utf8');
  return new Response(content, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Disposition': `attachment; filename="${dataset.file}"`,
      'X-Dataset-Version': snapshot.data_release,
    },
  });
}
