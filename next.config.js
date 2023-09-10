/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
        port: "",
        pathname: "/v0/b/pagerayu-ef573.appspot.com/**",
      },
    ],
  },
};

// eslint-disable-next-line no-undef
module.exports = nextConfig;
