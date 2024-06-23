const execSync = require('child_process').execSync

const lastCommitCommand = 'git rev-parse HEAD'
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

const cspHeader = `
    default-src 'self';
    script-src 'self' 'unsafe-eval' 'unsafe-inline';
    style-src 'self' 'unsafe-inline';
    img-src 'self' blob: data:;
    font-src 'self';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    upgrade-insecure-requests;`

const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  transpilePackages: ['@qtc-repo/ui', '@qtc-repo/common', 'pdfjs-dist'],
  i18n: {
    locales: ['en'],
    defaultLocale: 'en',
  },
  publicRuntimeConfig: {
    site: {
      name: 'Quick Tax Claims Limited™',
      url: process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : 'https://quicktaxclaims.co.uk/',
      title: 'Quick Tax Claims Limited™ - Refund Tax Claim Platform',
      description:
        'Quick Tax Claims Limited | Company Number: 14377745 | Address: International House, 61 Mosley Street, Manchester, M2 3HZ | info@quicktaxclaims.co.uk',
      socialPreview: '/images/favicon.png',
      domain: 'https://quicktaxclaims.co.uk/',
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'flowbite.s3.amazonaws.com',
        pathname: '/**',
      },
    ],
  },
  productionBrowserSourceMaps: true,

  async generateBuildId() {
    return execSync(lastCommitCommand).toString().trim()
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: cspHeader.replace(/\n/g, ''),
          },
        ],
      },
    ]
  },
}

module.exports = withBundleAnalyzer(nextConfig)
