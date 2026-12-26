import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/work/stroky",
        destination: "/products/stroky",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
