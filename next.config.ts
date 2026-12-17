import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Product images are served from fakestoreapi.com
    remotePatterns: [{ protocol: "https", hostname: "fakestoreapi.com" }],
  },
};

export default nextConfig;
