/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  compiler: {
    // Remove console.log in production for cleaner logs
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // Turbopack optimizations
  experimental: {
    turbo: {
      resolveExtensions: ['.tsx', '.ts', '.jsx', '.js', '.json'],
    },
  },
  cacheMaxMemorySize: 50 * 1024 * 1024,
}

module.exports = nextConfig
