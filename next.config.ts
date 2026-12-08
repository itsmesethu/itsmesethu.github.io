
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost"],

  output: "export",
  basePath: "/my-new-portfolio",
  trailingSlash: true,

  images: {
    unoptimized: true,
  },
};

export default nextConfig;
