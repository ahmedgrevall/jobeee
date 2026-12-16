import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [{ source: "/author/ahmed-fayyaz", destination: "/author/ma-grewall", permanent: true }];
  },
};
export default nextConfig;
