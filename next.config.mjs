/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/kyloot-website',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
