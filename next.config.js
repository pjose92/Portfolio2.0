const withPWA = require("@ducanh2912/next-pwa").default({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
});

module.exports = withPWA({
  env: {
    ACCOUNT_INTERACTION_PUBLIC_KEY: process.env.ACCOUNT_INTERACTION_PUBLIC_KEY,
    ACCOUNT_INTERACTION_PRIVATE_KEY:
      process.env.ACCOUNT_INTERACTION_PRIVATE_KEY,
    INFURA_PROVIDER_SECRET: process.env.INFURA_PROVIDER_SECRET,
    INFURA_PROVIDER_ID: process.env.INFURA_PROVIDER_ID,
    ETHEREUM_NETWORK: process.env.ETHEREUM_NETWORK,
    CONTRACT_OWNER: process.env.CONTRACT_OWNER,
    CONTRACT_OWNER_PRIVATE_KEY: process.env.CONTRACT_OWNER_PRIVATE_KEY,
  },

  reactStrictMode: true,
});