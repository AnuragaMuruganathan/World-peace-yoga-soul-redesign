import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // One output format and a short size ladder keep Vercel's image cache small:
    // every format × width × quality is a separate cached transformation.
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1080, 1200, 1920],
    imageSizes: [64, 96, 128, 256, 384],
    qualities: [75],
    minimumCacheTTL: 2678400, // 31 days — source images never change in place
  },
  poweredByHeader: false,
  compress: true,
  async redirects() {
    return [
      { source: "/yoga-teacher-training-in-bali", destination: "/", permanent: true },
      { source: "/yoga-teacher-training-in-bali.php", destination: "/", permanent: true },
      { source: "/:slug(\\d+-hour-(?:kundalini-)?yoga-teacher-training-in-bali).php", destination: "/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
