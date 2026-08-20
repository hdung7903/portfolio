import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // The development route badge competes with the floating assistant UI.
  devIndicators: false,
  experimental: {
    viewTransition: true,
  },
};

export default nextConfig;
