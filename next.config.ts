// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // Permite TODOS los dominios (solución rápida)
      },
    ],
  },
};

export default nextConfig;
