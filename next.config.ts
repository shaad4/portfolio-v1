import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Include widths for small logos and the two-column project gallery at 1–3x.
  images: {
    imageSizes: [32, 48, 64, 96, 128, 160, 192, 256, 320, 384, 448, 512],
  },
};

export default nextConfig;
