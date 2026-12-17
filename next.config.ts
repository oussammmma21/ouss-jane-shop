import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/product/xmas-velvet-bows-8-pack", destination: "/shop", permanent: false },
    ];
  },
};

export default nextConfig;
