import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/strategyops",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
