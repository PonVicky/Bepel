import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/products",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/products/stroky",
        destination: "/work/stroky",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
