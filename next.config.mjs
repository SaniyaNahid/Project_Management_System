/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',

  basePath: '/Project_Management_System',
  assetPrefix: '/Project_Management_System/',

  trailingSlash: true,

  typescript: {
    ignoreBuildErrors: true,
  },

  images: {
    unoptimized: true,
  },
}

export default nextConfig
