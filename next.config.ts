import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/inquiries",
        destination: "https://ittechfusionsolutions.com/api/inquiries",
      },
      {
        source: "/api/verify/:code",
        destination:
          "https://ittechfusionsolutions.com/api/certificates/verify/:code",
      },
    ];
  },
  allowedDevOrigins: ["192.168.0.100"],

  experimental: {
    agentFeedback: true,
  },

  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
