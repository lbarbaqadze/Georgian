
import { NextConfig } from 'next'

const isProd = process.env.NODE_ENV === 'production'

const nextConfig: NextConfig = {
  output: 'export', 
  assetPrefix: isProd ? '/Georgian/' : '',
  basePath: isProd ? '/Georgian' : '',
  images: {
    unoptimized: true,
  },
}

export default nextConfig