/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Academy was removed from the site: send old links home.
  async redirects() {
    return [
      { source: "/academia", destination: "/", permanent: false },
      { source: "/academia/:slug*", destination: "/", permanent: false },
    ];
  },
  experimental: {},
  swcMinify: false,
  webpack: (config) => {
    config.cache = false;
    return config;
  },
};
export default nextConfig;
