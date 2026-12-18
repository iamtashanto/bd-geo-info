import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { createMetadata, siteConfig } from '@/lib/metadata';

export const metadata: Metadata = {
  ...createMetadata({ title: 'Bangladesh address data and SDKs' }),
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'bd-geo-info | Bangladesh address data and SDKs',
    template: '%s | bd-geo-info',
  },
  alternates: undefined,
  authors: [{ name: 'TA Shanto', url: 'https://tashanto.com' }],
  icons: { icon: '/favicon.svg' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col antialiased">
        <script dangerouslySetInnerHTML={{
          __html: "(function(){var t=localStorage.getItem('theme')||(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.classList.toggle('dark',t==='dark');})();",
        }} />
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:bg-white focus:text-slate-950 focus:p-3">Skip to content</a>
        <Header />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
