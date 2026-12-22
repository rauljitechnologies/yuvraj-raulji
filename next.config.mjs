/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  distDir: process.env.NEXT_DIST_DIR || '.next',
  /* The stylesheets held back the first paint on every page, so they ship inside
     the HTML. Measured under applied mobile throttling: LCP 2.5s to 1.1s. The
     cost is about 90 KB more HTML per page, compressed. Lighthouse's default
     simulated mode does not show the gain. */
  experimental: { inlineCss: true },
  outputFileTracingRoot: import.meta.dirname,
};
export default nextConfig;
