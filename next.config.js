/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Keep type checking on for safety
    ignoreBuildErrors: false,
  },
}

module.exports = nextConfig
