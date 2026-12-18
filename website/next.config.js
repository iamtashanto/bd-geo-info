const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: path.resolve(__dirname, '..'),
  async redirects() {
    return [{ source: '/og-image.png', destination: '/opengraph-image', permanent: true }];
  },
  transpilePackages: ['bd-geo-info'],
  webpack: (config) => {
    config.resolve.extensionAlias = {
      ...config.resolve.extensionAlias,
      '.js': ['.js', '.ts', '.tsx'],
    };
    config.resolve.alias = {
      ...config.resolve.alias,
      'bd-geo-info': path.resolve(__dirname, '../src/index.ts'),
    };
    return config;
  },
};

module.exports = nextConfig;
