import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

const canonical = 'https://bdgeoinfo.tashanto.com';
const site = process.argv[2] ?? canonical;
const expectedManifest = JSON.parse(await readFile(new URL('../../audit/snapshot.json', import.meta.url)));

async function get(path) {
  const res = await fetch(new URL(path, site));
  assert.equal(res.status, 200, path);
  return res;
}

const sitemap = await (await get('/sitemap.xml')).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
assert.equal(new Set(urls).size, urls.length, 'Duplicate sitemap entries');
assert.equal(urls.filter((url) => url.startsWith(`${canonical}/postcodes/`)).length, 64);
for (const path of ['/packages', '/data', '/postcodes']) assert.ok(urls.includes(canonical + path), path);

for (let i = 0; i < urls.length; i += 6) {
  await Promise.all(urls.slice(i, i + 6).map(async (url) => {
    const path = new URL(url).pathname;
    const html = await (await get(path)).text();
    const href = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert.ok(href, `Missing canonical for ${path}`);
    assert.equal(new URL(href).href, url, `Unexpected canonical for ${path}`);
    assert.match(html, /<h1[\s>]/, `Missing public heading for ${path}`);
    assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/i);
  }));
}

const manifest = await (await get('/data/download/snapshot.json')).json();
assert.deepEqual(manifest, expectedManifest);
for (const [file, checksum] of Object.entries(manifest.datasets)) {
  const res = await get(`/data/download/${file}`);
  const bytes = Buffer.from(await res.arrayBuffer());
  assert.equal(createHash('sha256').update(bytes).digest('hex'), checksum, file);
}

const robots = await (await get('/robots.txt')).text();
assert.match(robots, /User-Agent: \*\s+Allow: \//i);
assert.ok(robots.includes(`Sitemap: ${canonical}/sitemap.xml`));
const llms = await (await get('/llms.txt')).text();
const packagePage = await (await get('/packages')).text();
for (const path of ['/packages#javascript', '/packages#dart', '/packages#flutter', '/packages#php', '/packages#python', '/packages#go']) {
  assert.ok(llms.includes(canonical + path), path);
  assert.ok(packagePage.includes(`id="${path.split('#')[1]}"`), path);
}
const image = await get('/opengraph-image');
assert.equal(image.headers.get('content-type'), 'image/png');
assert.equal(Buffer.from(await image.arrayBuffer()).subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
console.log(`Verified ${urls.length} indexable pages, 64 district pages, six dataset checksums, crawler files and the social preview.`);
