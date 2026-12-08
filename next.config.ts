
import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const githubPagesConfig: NextConfig = {
  output: "export",
  basePath: "/my-new-portfolio",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost"],

  ...(isGitHubPages ? githubPagesConfig : {}),
};

export default nextConfig;
