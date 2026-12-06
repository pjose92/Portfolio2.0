const withPWA = require("@ducanh2912/next-pwa").default({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
});

module.exports = withPWA({
  // Never expose private keys or provider secrets through Next.js env.
  // Read sensitive credentials only in server-side code at runtime.
  env: {
    ACCOUNT_INTERACTION_PUBLIC_KEY: process.env.ACCOUNT_INTERACTION_PUBLIC_KEY,
    INFURA_PROVIDER_ID: process.env.INFURA_PROVIDER_ID,
    ETHEREUM_NETWORK: process.env.ETHEREUM_NETWORK,
    CONTRACT_OWNER: process.env.CONTRACT_OWNER,
  },

  outputFileTracingRoot: __dirname,
  reactStrictMode: true,
});