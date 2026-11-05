import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "cdn.resfu.com" },
      { protocol: "https", hostname: "es.besoccer.com" },
      { protocol: "https", hostname: "www.besoccer.com" },
      { protocol: "https", hostname: "cdn.besoccerapps.com" },
      { protocol: "https", hostname: "e00-marca.uecdn.es" },
      { protocol: "https", hostname: "phantom-marca.unidadeditorial.es" },
      { protocol: "https", hostname: "estaticos-cdn.prensaiberica.es" },
    ],
  },
};

export default nextConfig;
