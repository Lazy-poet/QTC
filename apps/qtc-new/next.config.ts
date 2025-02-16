import { nanoid } from 'nanoid'
const cspHeader = `
    default-src 'self' https:;
    script-src 'self' https: blob: 'unsafe-eval' 'unsafe-inline';
    style-src 'self' 'unsafe-inline';
    connect-src 'self' https: wss: data:;
    img-src 'self' blob: https: http: data:;
    font-src 'self';
    object-src 'self' data:;
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    upgrade-insecure-requests;`

const nextConfig = {
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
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
        protocol: 'http',
        hostname: 'localhost',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'flowbite.s3.amazonaws.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'zkfqakvzqywbqfuvgyzt.supabase.co',
        pathname: '/**',
      },
    ],
  },
  productionBrowserSourceMaps: true,

  async generateBuildId() {
    return nanoid(16)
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
      {
        source: '/api/socket',
        headers: [
          {
            key: 'Connection',
            value: 'upgrade',
          },
        ],
      },
    ]
  },
}

export default nextConfig
