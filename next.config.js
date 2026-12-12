/** @type {import('next').NextConfig} */
const nextConfig = {
  // Explicitly define the application root.
  outputFileTracingRoot: __dirname,

  // Enable additional React development checks.
  reactStrictMode: true,

  // Enable Styled Components compiler optimizations.
  compiler: {
    styledComponents: true,
  },
};

module.exports = nextConfig;