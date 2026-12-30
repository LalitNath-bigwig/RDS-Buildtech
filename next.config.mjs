/** @type {import('next').NextConfig} */
const nextConfig = {
  // Every address ends in a slash: /about/
  trailingSlash: true,
  // Earlier addresses of pages that have moved.
  redirects: () => [
    { source: "/service/collaboration/", destination: "/service/builder-collaboration/", permanent: true },
    { source: "/service/renovation/", destination: "/service/renovation-services/", permanent: true },
    { source: "/renovation-services/", destination: "/service/renovation-services/", permanent: true },
  ],
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"] },
    },
  },
};

export default nextConfig;
