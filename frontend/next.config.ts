import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    serverActions: { allowedOrigins: ['localhost:3000'] },
  },
  serverExternalPackages: ['better-sqlite3'],
}

export default nextConfig
