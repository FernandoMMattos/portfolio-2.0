import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [new URL("https://github.com/**")]
  },
  // Certificates used to be a page of its own; keep old links working
  async redirects() {
    return [
      {
        source: "/certificates",
        destination: "/about-me#certificates",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
