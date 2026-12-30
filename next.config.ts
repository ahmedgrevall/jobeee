import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [{ source: "/author/ahmed-fayyaz", destination: "/author/ma-grewall", permanent: true }, {source:"/blog/payslip-worked-examples",destination:"/blog/payslip-worked-examples-2026-27",permanent:true}];
  },
};
export default nextConfig;
