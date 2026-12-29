function resolveBackendApiUrl() {
  const raw = (process.env.BACKEND_API_URL || '').trim().replace(/\/+$/, '');
  const isVercelProd = process.env.VERCEL_ENV === 'production' || (process.env.VERCEL === '1' && process.env.NODE_ENV === 'production');

  if (!raw) {
    if (isVercelProd) {
      throw new Error(
        'BACKEND_API_URL must be configured on the Frontend Vercel project for /api/* proxying.'
      );
    }
    return null;
  }

  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error(`BACKEND_API_URL must be a valid absolute URL. Received: "${raw}".`);
  }

  if (isVercelProd && parsed.protocol !== 'https:') {
    throw new Error('BACKEND_API_URL must use https:// in Vercel production builds.');
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error(`BACKEND_API_URL must use http:// or https:// protocol.`);
  }

  if (isVercelProd && (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')) {
    throw new Error('BACKEND_API_URL cannot point to localhost in Vercel production builds.');
  }

  return raw;
}

const backendApiUrl = resolveBackendApiUrl();

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async rewrites() {
    if (!backendApiUrl) {
      return [];
    }
    return [
      {
        source: '/api/:path*',
        destination: `${backendApiUrl}/api/:path*`,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
