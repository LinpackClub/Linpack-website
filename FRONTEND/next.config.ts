import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/our-team",
        destination: "/team",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
