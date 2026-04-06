/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export: writes to /out for Capacitor webDir. No API routes or server runtime.
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Avoid bundling Node-only packages in server context during build (static export still uses build)
  serverExternalPackages: ["@tensorflow/tfjs"],
};

export default nextConfig;
