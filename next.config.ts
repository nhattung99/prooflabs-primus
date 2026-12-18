import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  serverExternalPackages: ["@primuslabs/zktls-core-sdk"],
  outputFileTracingIncludes: {
    "/api/live": ["./node_modules/@primuslabs/zktls-core-sdk/dist/**/*.js",
      "./node_modules/@primuslabs/zktls-core-sdk/dist/algorithm/client_plugin.wasm"],
    "/api/setup": ["./node_modules/@primuslabs/zktls-core-sdk/package.json"]
  }
};
export default nextConfig;
