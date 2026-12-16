import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    const routes = [
      "about",
      "services",
      "contact",
      "quote",
      "blog",
      "careers",
      "verify-certificate",
      "terms",
      "privacy-policy",
      "refund-policy",
    ];
    return [
      ...routes.map((path) => ({
        source: "/" + path + ".html",
        destination: "/" + path,
        permanent: true,
      })),
      {
        source: "/workshop-detail.html",
        has: [
          { type: "query", key: "slug", value: "(?<workshopSlug>[a-z0-9-]+)" },
        ],
        destination: "/academy/workshops/:workshopSlug",
        permanent: true,
      },
      {
        source: "/workshop-detail.html",
        destination: "/academy#workshops",
        permanent: true,
      },
      ...Object.entries({
        "/index.html": "/",
        "/projects.html": "/portfolio",
        "/courses.html": "/academy#courses",
        "/workshops.html": "/academy#workshops",
        "/packages.html": "/services#pricing",
        "/diplomas.html": "/diplomas",
        "/diploma": "/diplomas",
        "/team.html": "/about#team",
        "/request-a-quote": "/quote",
      }).map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
    ];
  },
  async rewrites() {
    return [
      {
        source: "/api/verify/:code",
        destination:
          "https://ittechfusionsolutions.com/api/certificates/verify/:code",
      },
    ];
  },
  allowedDevOrigins: ["192.168.0.100", "100.119.72.61"],

  experimental: {
    agentFeedback: true,
    turbopackPluginRuntimeStrategy: "workerThreads",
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
