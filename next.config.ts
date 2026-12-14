import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: false,
  typescript: {
    tsconfigPath: "tsconfig.build.json",
  },
};

export default nextConfig;
