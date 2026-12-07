import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [
      // The old pages folded into the new site: Insights became Writing, and the Ecosystem page became the Loop on the home page.
      { source: "/blog", destination: "/writing", permanent: true },
      { source: "/ecosystem", destination: "/#loop", permanent: false },
    ];
  },
};

export default nextConfig;
