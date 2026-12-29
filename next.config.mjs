/** @type {import('next').NextConfig} */
const nextConfig = {
  // Every address ends in a slash: /about/
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"] },
    },
  },
};

export default nextConfig;
