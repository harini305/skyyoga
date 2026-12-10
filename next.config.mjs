/** @type {import('next').NextConfig} */
const nextConfig = {
  // Images are pre-optimised by scripts/optimize-images.mjs; never use Vercel image optimisation.
  images: { unoptimized: true },
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/docs/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] },
      { source: "/video/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
};
export default nextConfig;
