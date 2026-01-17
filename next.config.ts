import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Optimize images
  images: {
    formats: ['image/avif', 'image/webp'],
  },

  // Environment variables that should be available on the client
  env: {
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  },

  // Turbopack configuration
  experimental: {
    turbo: {
      root: process.cwd(),
    },
  },
};

export default nextConfig;
