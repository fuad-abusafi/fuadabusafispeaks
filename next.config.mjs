/** @type {import('next').NextConfig} */
const nextConfig = {
  // Produces a plain static site in /out — deployable to Vercel, Netlify,
  // Cloudflare Pages or GitHub Pages with no server required.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  reactStrictMode: true
};
export default nextConfig;
