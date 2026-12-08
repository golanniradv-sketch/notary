import type { NextConfig } from 'next';

/**
 * STATIC_PREVIEW=1 builds a static export for a preview host such as GitHub
 * Pages (see scripts/build-preview.sh). The contact API does not exist there,
 * so the form tells the visitor to call or use WhatsApp instead.
 */
const preview = process.env.STATIC_PREVIEW === '1';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: { unoptimized: true },
  trailingSlash: true,
  ...(preview ? { output: 'export' as const } : {}),
  ...(basePath ? { basePath } : {}),
};

export default nextConfig;
