# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Web3 application using WalletConnect/MetaMask for authentication and smart contract interactions on Hyperliquid EVM chains.

## Local Development Workflow

Run two terminals:
1. `npm run dev:node` - Start local Hardhat blockchain
2. `npm run compile && npm run deploy:local` - Compile and deploy contract (copy address)
3. `npm run dev` - Start frontend at http://localhost:5173

## Build Commands

```bash
npm install                    # Install dependencies
npm run compile                # Compile smart contracts
npm run dev                    # Start frontend dev server (Vite)
npm run dev:node               # Start local Hardhat blockchain
```

## Deployment Commands

```bash
npm run deploy:local           # Deploy to local Hardhat node
npm run deploy:testnet         # Deploy to Hyperliquid testnet
npm run deploy:mainnet         # Deploy to Hyperliquid mainnet
```

## Test Commands

```bash
npm test                       # Run all tests
npm run test:watch             # Run tests in watch mode
npm run test:single "name"     # Run a single test by name
```

## Lint Commands

```bash
npm run lint                   # Check for linting errors
npm run lint:fix               # Auto-fix linting errors
```

## Architecture

### Chain IDs
- Hyperliquid Mainnet/Testnet: `998` (0x3E6)
- Local Hardhat: `31337`

### Core Library (`src/`)
- **src/lib/wallet.js** - `WalletConnection` class for MetaMask and WalletConnect authentication
- **src/lib/contract.js** - `ContractService` for smart contract read/write operations
- **src/config/chains.js** - Hyperliquid chain configurations (mainnet/testnet)

### Smart Contracts (`contracts/`)
- **contracts/Counter.sol** - Sample counter contract for testing

### Frontend (`frontend/`)
- **frontend/app.js** - Main application logic with ethers.js
- **frontend/index.html** - UI for wallet connection and contract interaction

### Scripts (`scripts/`)
- **scripts/deploy.js** - Hardhat deployment script

## Key Dependencies

- `ethers` - Ethereum library for wallet and contract interactions
- `@walletconnect/ethereum-provider` - WalletConnect v2 provider
- `hardhat` - Smart contract development framework
- `vite` - Frontend dev server

## Environment Setup

Copy `.env.example` to `.env` and configure:
- `PRIVATE_KEY` - Required for contract deployment
- `WALLETCONNECT_PROJECT_ID` - Required for WalletConnect (get from cloud.walletconnect.com)
