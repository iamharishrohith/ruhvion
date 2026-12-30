import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    // Single project pages return when the real projects are ready.
    return [{ source: "/work/:slug", destination: "/work", permanent: false }];
  },
};

export default nextConfig;
