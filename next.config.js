const securityHeaders = [
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Explicitly define the application root.
  outputFileTracingRoot: __dirname,

  // Enable additional React development checks.
  reactStrictMode: true,

  // Disable framework identification.
  poweredByHeader: false,

  // Enable Styled Components compiler optimizations.
  compiler: {
    styledComponents: true,
  },

  // Apply HTTP security headers across the application.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

module.exports = nextConfig;
