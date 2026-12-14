import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve AVIF where supported, WebP as fallback.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
