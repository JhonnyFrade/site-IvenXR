import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  experimental: { globalNotFound: true },
  devIndicators: false,
  partialPrefetching: true,
  turbopack: {
    rules: {
      // Only the Tailwind entry needs the loader. Theme colors use plain CSS.
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
