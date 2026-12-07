/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Product imagery in this boilerplate is served from placehold.co (see
    // data/mockData.js). Swap/extend this list once real product photography
    // is hosted on your own CDN (S3 + CloudFront, Cloudinary, Vercel Blob, etc).
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
        pathname: "/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },
};

module.exports = nextConfig;
