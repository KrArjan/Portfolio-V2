import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // opt-in source maps for profiling builds: PROFILE_MAPS=1 npm run build
  productionBrowserSourceMaps: process.env.PROFILE_MAPS === "1",
};

export default nextConfig;
