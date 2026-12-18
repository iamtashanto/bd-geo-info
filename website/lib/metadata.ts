import type { Metadata } from 'next';

export const siteConfig = {
  name: 'bd-geo-info',
  description: 'Bangladesh address data, postcode lookup, and open-source SDKs for JavaScript, Dart, Flutter, PHP, Python, and Go. Browse in English and বাংলা.',
  url: 'https://bdgeoinfo.tashanto.com',
  github: 'https://github.com/iamtashanto/bd-geo-info',
  npm: 'https://www.npmjs.com/package/bd-geo-info',
  support: 'https://www.supportkori.com/iamtashanto',
};

export function createMetadata({
  title,
  description = siteConfig.description,
  path = '/',
}: {
  title: string;
  description?: string;
  path?: string;
}): Metadata {
  const url = new URL(path, siteConfig.url).href;
  const image = new URL('/opengraph-image', siteConfig.url).href;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: 'en_BD',
      images: [{ url: image, width: 1200, height: 630, alt: 'bd-geo-info Bangladesh Address Data' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
