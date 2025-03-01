import { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    useWasmBinary: true,
    nodeMiddleware: true,
  },
  compiler: {
    styledComponents: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.googleusercontent.com",
        port: "",
        pathname: "**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "5002",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8080",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "photo.pagerayu.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "devphoto.pagerayu.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

module.exports = nextConfig;
