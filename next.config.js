module.exports = {
  // Only expose non-sensitive configuration.
  env: {
    ACCOUNT_INTERACTION_PUBLIC_KEY:
      process.env.ACCOUNT_INTERACTION_PUBLIC_KEY,
    INFURA_PROVIDER_ID:
      process.env.INFURA_PROVIDER_ID,
    ETHEREUM_NETWORK:
      process.env.ETHEREUM_NETWORK,
    CONTRACT_OWNER:
      process.env.CONTRACT_OWNER,
  },

  outputFileTracingRoot: __dirname,

  reactStrictMode: true,

  // Enable Styled Components compiler optimizations.
  compiler: {
    styledComponents: true,
  },
};