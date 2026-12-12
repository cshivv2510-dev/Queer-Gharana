import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/Queer-Gharana",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
