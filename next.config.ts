import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The consulting homepage is a static file. The LinkedIn tool's landing page lives at /linkedin.
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/home.html" }], afterFiles: [], fallback: [] };
  },
};

export default nextConfig;
