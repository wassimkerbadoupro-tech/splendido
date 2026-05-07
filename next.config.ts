import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.GITHUB_PAGES_BASE_PATH || "",
  assetPrefix: process.env.GITHUB_PAGES_BASE_PATH || "",
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
      {
        protocol: "https",
        hostname: "www.bigmammagroup.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
