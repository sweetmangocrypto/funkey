export const CHAINS = {
  hyperliquidMainnet: {
    chainId: 998,
    chainIdHex: '0x3E6',
    name: 'Hyperliquid Mainnet',
    rpcUrl: 'https://rpc.hyperliquid.xyz/evm',
    blockExplorer: 'https://explorer.hyperliquid.xyz',
    nativeCurrency: {
      name: 'HYPE',
      symbol: 'HYPE',
      decimals: 18
    }
  },
  hyperliquidTestnet: {
    chainId: 998,
    chainIdHex: '0x3E6',
    name: 'Hyperliquid Testnet',
    rpcUrl: 'https://rpc.hyperliquid-testnet.xyz/evm',
    blockExplorer: 'https://explorer.hyperliquid-testnet.xyz',
    nativeCurrency: {
      name: 'HYPE',
      symbol: 'HYPE',
      decimals: 18
    }
  }
};

export const DEFAULT_CHAIN = CHAINS.hyperliquidMainnet;
