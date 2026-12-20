/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export: every route becomes /route/index.html, so Hostinger
  // (or any static host) serves deep links directly. No Node server needed.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};
export default nextConfig;
