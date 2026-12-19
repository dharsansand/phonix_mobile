/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30, // cache optimized images for 30 days
  },
  experimental: {
    inlineCss: true, // needs Next.js 15.3 or newer
  },
  trailingSlash: false,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "phonixmobile.store",
          },
        ],
        destination: "https://www.phonixmobile.store/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
