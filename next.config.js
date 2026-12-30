/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Turbopack optimizations
  experimental: {
    turbo: {
      // Persist cache between builds for faster incremental builds
      resolveExtensions: ['.tsx', '.ts', '.jsx', '.js', '.json'],
    },
  },
  // Enable persistent caching
  cacheHandler: undefined, // Use default Next.js cache
  cacheMaxMemorySize: 50 * 1024 * 1024, // 50MB in-memory cache
}

module.exports = nextConfig
