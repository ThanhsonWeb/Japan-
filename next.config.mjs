/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep builds light and avoid excessive child processes on Windows.
  experimental: { cpus: 1 },
};

export default nextConfig;
