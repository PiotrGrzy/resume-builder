import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "4mb",
    }
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lidaa7jsk2cjvoig.public.blob.vercel-storage.com",
      },
    ],
  },
};

export default nextConfig;

// youtube mark: 6.26