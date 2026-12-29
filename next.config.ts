import { networkInterfaces } from 'node:os'
import type { NextConfig } from 'next'

const localIPs = Object.values(networkInterfaces())
  .flat()
  .filter(
    (entry): entry is NonNullable<typeof entry> => entry?.family === 'IPv4' && !entry.internal,
  )
  .map((entry) => entry.address)

const config: NextConfig = {
  allowedDevOrigins: ['127.0.0.1', '192.168.*.*', '10.*.*.*', '*.local', ...localIPs],
  devIndicators: false,
  images: { qualities: [75, 88] },
  poweredByHeader: false,
  experimental: { cpus: 3 },
  async redirects() {
    const fromWWW = [{ type: 'host' as const, value: 'www\\.srigurubrundavanaastrology\\.com' }]
    return [
      {
        source: '/',
        has: fromWWW,
        destination: 'https://srigurubrundavanaastrology.com/en',
        permanent: true,
      },
      {
        source: '/:path*',
        has: fromWWW,
        destination: 'https://srigurubrundavanaastrology.com/:path*',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Content-Security-Policy',
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline'" +
              (process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : '') +
              "; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; frame-src https://www.google.com; frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'",
          },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
}
export default config
