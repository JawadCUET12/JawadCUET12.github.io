/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build a fully static site into ./out for GitHub Pages.
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
