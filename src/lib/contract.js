import { Contract, JsonRpcProvider } from 'ethers';
import { DEFAULT_CHAIN } from '../config/chains.js';

export class ContractService {
  constructor(wallet) {
    this.wallet = wallet;
    this.contracts = new Map();
  }

  getReadOnlyProvider() {
    return new JsonRpcProvider(DEFAULT_CHAIN.rpcUrl);
  }

  loadContract(address, abi, name) {
    if (!this.wallet.signer) {
      throw new Error('Wallet not connected');
    }

    const contract = new Contract(address, abi, this.wallet.signer);
    if (name) {
      this.contracts.set(name, contract);
    }
    return contract;
  }

  loadReadOnlyContract(address, abi) {
    const provider = this.getReadOnlyProvider();
    return new Contract(address, abi, provider);
  }

  getContract(name) {
    return this.contracts.get(name);
  }

  async call(contract, method, ...args) {
    try {
      return await contract[method](...args);
    } catch (error) {
      throw new Error(`Contract call failed: ${error.message}`);
    }
  }

  async send(contract, method, ...args) {
    try {
      const tx = await contract[method](...args);
      const receipt = await tx.wait();
      return receipt;
    } catch (error) {
      throw new Error(`Transaction failed: ${error.message}`);
    }
  }

  async estimateGas(contract, method, ...args) {
    return contract[method].estimateGas(...args);
  }
}
