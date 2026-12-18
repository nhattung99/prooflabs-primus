import type { NextConfig } from "next";
const nextConfig: NextConfig = { reactStrictMode: true, devIndicators: false, serverExternalPackages: ["@primuslabs/zktls-core-sdk"] };
export default nextConfig;
