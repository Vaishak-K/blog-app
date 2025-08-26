/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Allow builds to continue even if there are ESLint errors
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
