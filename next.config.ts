import type { NextConfig } from "next";

const requestedBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() ?? "";
const normalizedBasePath = requestedBasePath.replace(/^\/+|\/+$/g, "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: normalizedBasePath ? `/${normalizedBasePath}` : undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
