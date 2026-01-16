require('dotenv/config');
require('@nomicfoundation/hardhat-ethers');

const PRIVATE_KEY = process.env.PRIVATE_KEY || '0x0000000000000000000000000000000000000000000000000000000000000000';

module.exports = {
  solidity: '0.8.24',
  networks: {
    hyperliquidMainnet: {
      url: 'https://rpc.hyperliquid.xyz/evm',
      chainId: 998,
      accounts: [PRIVATE_KEY]
    },
    hyperliquidTestnet: {
      url: 'https://rpc.hyperliquid-testnet.xyz/evm',
      chainId: 998,
      accounts: [PRIVATE_KEY]
    },
    localhost: {
      url: 'http://127.0.0.1:8545',
      chainId: 31337
    }
  },
  paths: {
    sources: './contracts',
    artifacts: './artifacts'
  }
};
