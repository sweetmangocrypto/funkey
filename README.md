# Funkey

Web3 demo application with MetaMask wallet authentication and smart contract interactions on Hyperliquid EVM.

## Quick Start (Local Development)

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Local Blockchain

In one terminal, start a local Hardhat node:

```bash
npm run dev:node
```

This starts a local Ethereum node at `http://127.0.0.1:8545` with pre-funded test accounts.

### 3. Deploy the Contract

In another terminal, compile and deploy the Counter contract:

```bash
npm run compile
npm run deploy:local
```

Copy the deployed contract address from the output.

### 4. Configure MetaMask

Add the local network to MetaMask:
- Network Name: `Localhost 8545`
- RPC URL: `http://127.0.0.1:8545`
- Chain ID: `31337`
- Currency Symbol: `ETH`

Import a test account using one of the private keys shown when you started `npm run dev:node`.

### 5. Start the Frontend

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

### 6. Use the Demo

1. Click "Connect MetaMask" and approve the connection
2. Paste the contract address from step 3 into the input field
3. Click "Load Contract"
4. Use the increment/decrement buttons to interact with the contract

## Deploying to Hyperliquid

### Testnet

```bash
# Set your private key in .env
npm run deploy:testnet
```

### Mainnet

```bash
npm run deploy:mainnet
```

## Project Structure

```
funkey/
├── contracts/          # Solidity smart contracts
│   └── Counter.sol     # Sample counter contract
├── frontend/           # Web frontend
│   ├── index.html
│   ├── app.js
│   └── styles.css
├── scripts/            # Deployment scripts
│   └── deploy.js
├── src/                # Core library
│   ├── lib/
│   │   ├── wallet.js   # Wallet connection utilities
│   │   └── contract.js # Contract interaction utilities
│   └── config/
│       └── chains.js   # Chain configurations
└── hardhat.config.js   # Hardhat configuration
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start frontend dev server |
| `npm run dev:node` | Start local Hardhat blockchain |
| `npm run compile` | Compile smart contracts |
| `npm run deploy:local` | Deploy to local node |
| `npm run deploy:testnet` | Deploy to Hyperliquid testnet |
| `npm run deploy:mainnet` | Deploy to Hyperliquid mainnet |
| `npm run lint` | Run ESLint |
| `npm test` | Run tests |
