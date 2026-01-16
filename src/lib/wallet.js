import { BrowserProvider } from 'ethers';
import { EthereumProvider } from '@walletconnect/ethereum-provider';
import { DEFAULT_CHAIN, CHAINS } from '../config/chains.js';

export class WalletConnection {
  constructor() {
    this.provider = null;
    this.signer = null;
    this.address = null;
    this.chainId = null;
  }

  async connectMetaMask() {
    if (typeof window === 'undefined' || !window.ethereum) {
      throw new Error('MetaMask not installed');
    }

    const accounts = await window.ethereum.request({
      method: 'eth_requestAccounts'
    });

    this.provider = new BrowserProvider(window.ethereum);
    this.signer = await this.provider.getSigner();
    this.address = accounts[0];
    this.chainId = await this.getChainId();

    this.setupEventListeners(window.ethereum);

    return {
      address: this.address,
      chainId: this.chainId
    };
  }

  async connectWalletConnect(projectId) {
    if (!projectId) {
      throw new Error('WalletConnect projectId required');
    }

    const wcProvider = await EthereumProvider.init({
      projectId,
      chains: [DEFAULT_CHAIN.chainId],
      optionalChains: Object.values(CHAINS).map(c => c.chainId),
      showQrModal: true,
      metadata: {
        name: 'Funkey',
        description: 'Funkey Web3 Application',
        url: 'https://funkey.app',
        icons: []
      }
    });

    await wcProvider.connect();

    this.provider = new BrowserProvider(wcProvider);
    this.signer = await this.provider.getSigner();
    this.address = await this.signer.getAddress();
    this.chainId = await this.getChainId();

    this.setupEventListeners(wcProvider);

    return {
      address: this.address,
      chainId: this.chainId
    };
  }

  async switchToHyperliquid() {
    const chain = DEFAULT_CHAIN;

    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: chain.chainIdHex }]
      });
    } catch (error) {
      if (error.code === 4902) {
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [{
            chainId: chain.chainIdHex,
            chainName: chain.name,
            rpcUrls: [chain.rpcUrl],
            blockExplorerUrls: [chain.blockExplorer],
            nativeCurrency: chain.nativeCurrency
          }]
        });
      } else {
        throw error;
      }
    }

    this.chainId = chain.chainId;
  }

  async getChainId() {
    const network = await this.provider.getNetwork();
    return Number(network.chainId);
  }

  async signMessage(message) {
    if (!this.signer) {
      throw new Error('Wallet not connected');
    }
    return this.signer.signMessage(message);
  }

  setupEventListeners(ethereumProvider) {
    ethereumProvider.on('accountsChanged', (accounts) => {
      this.address = accounts[0] || null;
    });

    ethereumProvider.on('chainChanged', (chainId) => {
      this.chainId = parseInt(chainId, 16);
    });

    ethereumProvider.on('disconnect', () => {
      this.disconnect();
    });
  }

  disconnect() {
    this.provider = null;
    this.signer = null;
    this.address = null;
    this.chainId = null;
  }

  isConnected() {
    return this.address !== null;
  }
}

export const wallet = new WalletConnection();
