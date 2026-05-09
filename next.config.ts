import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages
  output: "export",

  // If deploying to https://<username>.github.io/<repo-name>/
  // uncomment and replace "csc2000-study-hub" with your actual repo name:
  // basePath: "/csc2000-study-hub",
  // assetPrefix: "/csc2000-study-hub/",

  // Disable image optimization (not supported in static export)
  images: {
    unoptimized: true,
  },

  // Add trailing slashes so GitHub Pages serves index.html correctly
  trailingSlash: true,

  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
