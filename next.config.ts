import type {NextConfig} from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true, // This ensures consistent URL structures for static exports
  images: {unoptimized: true},
  pageExtensions: ['js', 'jsx', 'mdx', 'md', 'ts', 'tsx'],
};

export default nextConfig;
