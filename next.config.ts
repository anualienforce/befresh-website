import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is static, so the site is exported to plain files in `out/` for Firebase Hosting.
  output: "export",
  // The export has no image server; the images are already sized WebP files.
  images: { unoptimized: true },
};

export default nextConfig;
