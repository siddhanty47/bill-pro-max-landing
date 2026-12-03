import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // /privacy/ → out/privacy/index.html, which every static host serves.
  trailingSlash: true,
};

export default nextConfig;
