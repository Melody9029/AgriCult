import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "x-kilo", value: "johon" }],
      },
    ]
  },
};

export default nextConfig;
