import { BrowserProvider, Contract } from 'ethers';

const COUNTER_ABI = [
  'function count() view returns (uint256)',
  'function increment() external',
  'function decrement() external',
  'function setCount(uint256 _newCount) external',
  'function getCount() external view returns (uint256)',
  'event CountChanged(uint256 newCount, address changedBy)'
];

const HYPERLIQUID_CHAIN = {
  chainId: '0x3E6',
  chainName: 'Hyperliquid Mainnet',
  rpcUrls: ['https://rpc.hyperliquid.xyz/evm'],
  blockExplorerUrls: ['https://explorer.hyperliquid.xyz'],
  nativeCurrency: {
    name: 'HYPE',
    symbol: 'HYPE',
    decimals: 18
  }
};

let provider = null;
let signer = null;
let contract = null;
let userAddress = null;

// DOM Elements
const walletStatus = document.getElementById('wallet-status');
const walletAddress = document.getElementById('wallet-address');
const chainInfo = document.getElementById('chain-info');
const connectBtn = document.getElementById('connect-metamask');
const disconnectBtn = document.getElementById('disconnect');
const contractSection = document.getElementById('contract-section');
const countValue = document.getElementById('count-value');
const incrementBtn = document.getElementById('increment');
const decrementBtn = document.getElementById('decrement');
const setCountBtn = document.getElementById('set-count');
const setCountInput = document.getElementById('set-count-input');
const contractAddressInput = document.getElementById('contract-address');
const loadContractBtn = document.getElementById('load-contract');
const txStatus = document.getElementById('tx-status');

// Connect MetaMask
connectBtn.addEventListener('click', async () => {
  if (typeof window.ethereum === 'undefined') {
    alert('MetaMask is not installed. Please install MetaMask to use this app.');
    return;
  }

  try {
    const accounts = await window.ethereum.request({
      method: 'eth_requestAccounts'
    });

    provider = new BrowserProvider(window.ethereum);
    signer = await provider.getSigner();
    userAddress = accounts[0];

    updateWalletUI(true);
    await checkAndSwitchChain();
    setupEventListeners();

    // Try to load contract if address is already entered
    if (contractAddressInput.value) {
      loadContract();
    }
  } catch (error) {
    console.error('Connection error:', error);
    showTxStatus(`Connection failed: ${error.message}`, 'error');
  }
});

// Disconnect
disconnectBtn.addEventListener('click', () => {
  provider = null;
  signer = null;
  contract = null;
  userAddress = null;
  updateWalletUI(false);
  contractSection.style.display = 'none';
});

// Load Contract
loadContractBtn.addEventListener('click', loadContract);

function loadContract() {
  const address = contractAddressInput.value.trim();
  if (!address) {
    showTxStatus('Please enter a contract address', 'error');
    return;
  }

  if (!signer) {
    showTxStatus('Please connect your wallet first', 'error');
    return;
  }

  try {
    contract = new Contract(address, COUNTER_ABI, signer);
    contractSection.style.display = 'block';
    refreshCount();
    showTxStatus('Protocol link established', 'success');
  } catch (error) {
    showTxStatus(`Link failed: ${error.message}`, 'error');
  }
}

// Increment
incrementBtn.addEventListener('click', async () => {
  if (!contract) return;

  try {
    showTxStatus('Transmitting to network...', 'pending');
    const tx = await contract.increment();
    showTxStatus('Awaiting block confirmation...', 'pending');
    await tx.wait();
    showTxStatus('Execution complete', 'success');
    refreshCount();
  } catch (error) {
    showTxStatus(`Execution failed: ${error.message}`, 'error');
  }
});

// Decrement
decrementBtn.addEventListener('click', async () => {
  if (!contract) return;

  try {
    showTxStatus('Transmitting to network...', 'pending');
    const tx = await contract.decrement();
    showTxStatus('Awaiting block confirmation...', 'pending');
    await tx.wait();
    showTxStatus('Execution complete', 'success');
    refreshCount();
  } catch (error) {
    showTxStatus(`Execution failed: ${error.message}`, 'error');
  }
});

// Set Count
setCountBtn.addEventListener('click', async () => {
  if (!contract) return;

  const newCount = setCountInput.value;
  if (newCount === '') {
    showTxStatus('Value required', 'error');
    return;
  }

  try {
    showTxStatus('Transmitting to network...', 'pending');
    const tx = await contract.setCount(newCount);
    showTxStatus('Awaiting block confirmation...', 'pending');
    await tx.wait();
    showTxStatus('Execution complete', 'success');
    setCountInput.value = '';
    refreshCount();
  } catch (error) {
    showTxStatus(`Execution failed: ${error.message}`, 'error');
  }
});

async function refreshCount() {
  if (!contract) return;

  try {
    const count = await contract.getCount();
    countValue.textContent = count.toString();
  } catch (error) {
    console.error('Failed to fetch count:', error);
    countValue.textContent = 'Error';
  }
}

function updateWalletUI(connected) {
  if (connected) {
    walletStatus.textContent = 'Online';
    walletStatus.className = 'status connected';
    walletAddress.textContent = `${userAddress.slice(0, 6)}...${userAddress.slice(-4)}`;
    connectBtn.disabled = true;
    disconnectBtn.disabled = false;
  } else {
    walletStatus.textContent = 'Offline';
    walletStatus.className = 'status disconnected';
    walletAddress.textContent = '';
    chainInfo.textContent = '';
    connectBtn.disabled = false;
    disconnectBtn.disabled = true;
  }
}

async function checkAndSwitchChain() {
  try {
    const network = await provider.getNetwork();
    const chainId = Number(network.chainId);

    if (chainId === 998) {
      chainInfo.textContent = 'Network: Hyperliquid Mainnet // ID: 998';
    } else if (chainId === 31337) {
      chainInfo.textContent = 'Network: Local Node // ID: 31337';
    } else {
      chainInfo.textContent = `Network: Unknown // ID: ${chainId}`;
    }
  } catch (error) {
    console.error('Chain check error:', error);
  }
}

async function switchToHyperliquid() {
  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: HYPERLIQUID_CHAIN.chainId }]
    });
  } catch (error) {
    if (error.code === 4902) {
      await window.ethereum.request({
        method: 'wallet_addEthereumChain',
        params: [HYPERLIQUID_CHAIN]
      });
    }
  }
}

function setupEventListeners() {
  window.ethereum.on('accountsChanged', (accounts) => {
    if (accounts.length === 0) {
      disconnectBtn.click();
    } else {
      userAddress = accounts[0];
      updateWalletUI(true);
    }
  });

  window.ethereum.on('chainChanged', () => {
    window.location.reload();
  });
}

function showTxStatus(message, type) {
  txStatus.textContent = message;
  txStatus.className = `tx-status ${type}`;
}
