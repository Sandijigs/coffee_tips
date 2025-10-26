import { BrowserProvider, Contract, parseEther, formatEther } from 'ethers';
import {
  COFFEE_TIPS_ABI,
  FACTORY_ABI,
  CONTRACT_ADDRESSES,
} from '@/config/contracts';
import type {
  Tip,
  FormattedTip,
  TipStats,
  FormattedTipStats,
  FormattedTipperInfo,
} from '@/types';

/**
 * Get ethers provider from window.ethereum
 */
export const getProvider = async () => {
  if (!window.ethereum) {
    throw new Error('No ethereum provider found. Please install MetaMask or another wallet.');
  }
  return new BrowserProvider(window.ethereum);
};

/**
 * Get contract instance
 */
export const getContract = async (
  address: string,
  abi: readonly string[],
  needsSigner = false
) => {
  const provider = await getProvider();

  if (needsSigner) {
    const signer = await provider.getSigner();
    return new Contract(address, abi, signer);
  }

  return new Contract(address, abi, provider);
};

/**
 * Get CoffeeTips contract instance
 */
export const getCoffeeTipsContract = async (address: string, needsSigner = false) => {
  return getContract(address, COFFEE_TIPS_ABI, needsSigner);
};

/**
 * Get Factory contract instance
 */
export const getFactoryContract = async (chainId: number, needsSigner = false) => {
  const addresses = chainId === 84532
    ? CONTRACT_ADDRESSES.baseSepolia
    : CONTRACT_ADDRESSES.base;

  return getContract(addresses.factory, FACTORY_ABI, needsSigner);
};

/**
 * Format tip for display
 */
export const formatTip = (tip: Tip): FormattedTip => ({
  tipper: tip.tipper,
  amount: formatEther(tip.amount),
  message: tip.message,
  timestamp: Number(tip.timestamp),
  season: Number(tip.season),
  date: new Date(Number(tip.timestamp) * 1000),
});

/**
 * Format tip stats for display
 */
export const formatTipStats = (stats: TipStats): FormattedTipStats => ({
  totalAmount: formatEther(stats.totalAmount),
  averageTip: formatEther(stats.averageTip),
  tipCount: Number(stats.tipCount),
  uniqueTipperCount: Number(stats.uniqueTipperCount),
});

/**
 * Format tipper info for display
 */
export const formatTipperInfo = (
  address: string,
  totalAmount: bigint,
  tipCount: bigint
): FormattedTipperInfo => ({
  address,
  totalAmount: formatEther(totalAmount),
  tipCount: Number(tipCount),
});

// ============= Contract Read Functions =============

/**
 * Get recent tips from contract
 */
export const getRecentTips = async (
  contractAddress: string,
  count: number
): Promise<FormattedTip[]> => {
  const contract = await getCoffeeTipsContract(contractAddress);
  const tips = await contract.getRecentTips(count);
  return tips.map(formatTip);
};

/**
 * Get tip statistics
 */
export const getTipStats = async (
  contractAddress: string
): Promise<FormattedTipStats> => {
  const contract = await getCoffeeTipsContract(contractAddress);
  const stats = await contract.getTipStats();
  return formatTipStats({
    totalAmount: stats[0],
    averageTip: stats[1],
    tipCount: stats[2],
    uniqueTipperCount: stats[3],
  });
};

/**
 * Get top tippers
 */
export const getTopTippers = async (
  contractAddress: string,
  limit: number
): Promise<FormattedTipperInfo[]> => {
  const contract = await getCoffeeTipsContract(contractAddress);
  const [addresses, amounts] = await contract.getTopTippers(limit);

  return addresses.map((address: string, index: number) =>
    formatTipperInfo(address, amounts[index], 0n) // tipCount not returned, would need separate call
  );
};

/**
 * Get creator balance
 */
export const getCreatorBalance = async (
  contractAddress: string
): Promise<string> => {
  const contract = await getCoffeeTipsContract(contractAddress);
  const balance = await contract.getCreatorBalance();
  return formatEther(balance);
};

/**
 * Get total tips count
 */
export const getTotalTips = async (
  contractAddress: string
): Promise<number> => {
  const contract = await getCoffeeTipsContract(contractAddress);
  const total = await contract.getTotalTips();
  return Number(total);
};

/**
 * Get contract owner
 */
export const getOwner = async (contractAddress: string): Promise<string> => {
  const contract = await getCoffeeTipsContract(contractAddress);
  return contract.owner();
};

/**
 * Get tip jar address from factory
 */
export const getTipJarAddress = async (
  creatorAddress: string,
  chainId: number
): Promise<string> => {
  const factory = await getFactoryContract(chainId);
  return factory.getTipJar(creatorAddress);
};

/**
 * Check if address has a tip jar
 */
export const hasTipJar = async (
  creatorAddress: string,
  chainId: number
): Promise<boolean> => {
  const factory = await getFactoryContract(chainId);
  return factory.hasTipJar(creatorAddress);
};

// ============= Contract Write Functions =============

/**
 * Send a tip to creator
 */
export const sendTip = async (
  contractAddress: string,
  amount: string,
  message: string
) => {
  const contract = await getCoffeeTipsContract(contractAddress, true);
  const tx = await contract.sendTip(message, {
    value: parseEther(amount),
  });
  return tx.wait();
};

/**
 * Withdraw creator balance
 */
export const withdrawBalance = async (contractAddress: string) => {
  const contract = await getCoffeeTipsContract(contractAddress, true);
  const tx = await contract.withdrawBalance();
  return tx.wait();
};

/**
 * Create a new tip jar
 */
export const createTipJar = async (chainId: number) => {
  const factory = await getFactoryContract(chainId, true);
  const tx = await factory.createTipJar();
  const receipt = await tx.wait();

  // Get the created tip jar address from event
  const event = receipt.logs.find((log: any) => {
    try {
      return factory.interface.parseLog(log)?.name === 'TipJarCreated';
    } catch {
      return false;
    }
  });

  if (event) {
    const parsed = factory.interface.parseLog(event);
    return parsed?.args?.tipJar;
  }

  throw new Error('Tip jar creation failed');
};

/**
 * Start a new season (owner only)
 */
export const startNewSeason = async (contractAddress: string) => {
  const contract = await getCoffeeTipsContract(contractAddress, true);
  const tx = await contract.startNewSeason();
  return tx.wait();
};

/**
 * Set beneficiary (owner only)
 */
export const setBeneficiary = async (
  contractAddress: string,
  beneficiaryAddress: string
) => {
  const contract = await getCoffeeTipsContract(contractAddress, true);
  const tx = await contract.setBeneficiary(beneficiaryAddress);
  return tx.wait();
};

/**
 * Format address for display (0x1234...5678)
 */
export const formatAddress = (address: string): string => {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

/**
 * Open block explorer for address
 */
export const openInExplorer = (address: string, chainId: number) => {
  const baseUrl = chainId === 84532
    ? 'https://sepolia.basescan.org'
    : 'https://basescan.org';
  window.open(`${baseUrl}/address/${address}`, '_blank');
};
