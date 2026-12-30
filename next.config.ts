import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This folder uses the packages that are installed two folders up.
  turbopack: { root: path.join(__dirname, "../..") },
  poweredByHeader: false,
  async redirects() {
    // Single project pages return when the real projects are ready.
    return [{ source: "/work/:slug", destination: "/work", permanent: false }];
  },
};

export default nextConfig;
