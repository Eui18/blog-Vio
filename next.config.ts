import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Mantiene compatibilidad total con SSR dinámico y contenedores Docker ligeros (standalone)
  output: 'standalone',
  poweredByHeader: false,
  images: {
    // Permite imágenes remotas provenientes del CMS o CDN sin bloquear formatos modernos
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
};

export default nextConfig;