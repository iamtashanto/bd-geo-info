const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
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
