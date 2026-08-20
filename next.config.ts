import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // The development route badge competes with the floating assistant UI.
  devIndicators: false,
};

export default nextConfig;
