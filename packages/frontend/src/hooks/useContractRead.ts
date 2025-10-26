import { useQuery } from '@tanstack/react-query';
import {
  getRecentTips,
  getTipStats,
  getTopTippers,
  getCreatorBalance,
  getTotalTips,
  getOwner,
  getTipJarAddress,
  hasTipJar,
} from '@/services/contractService';

/**
 * Hook to fetch recent tips
 */
export const useRecentTips = (contractAddress: string, count: number = 10) => {
  return useQuery({
    queryKey: ['recentTips', contractAddress, count],
    queryFn: () => getRecentTips(contractAddress, count),
    enabled: !!contractAddress,
    refetchInterval: 30000, // Refetch every 30 seconds
  });
};

/**
 * Hook to fetch tip statistics
 */
export const useTipStats = (contractAddress: string) => {
  return useQuery({
    queryKey: ['tipStats', contractAddress],
    queryFn: () => getTipStats(contractAddress),
    enabled: !!contractAddress,
    refetchInterval: 30000,
  });
};

/**
 * Hook to fetch top tippers leaderboard
 */
export const useTopTippers = (contractAddress: string, limit: number = 10) => {
  return useQuery({
    queryKey: ['topTippers', contractAddress, limit],
    queryFn: () => getTopTippers(contractAddress, limit),
    enabled: !!contractAddress,
    refetchInterval: 60000, // Refetch every minute
  });
};

/**
 * Hook to fetch creator balance
 */
export const useCreatorBalance = (contractAddress: string) => {
  return useQuery({
    queryKey: ['creatorBalance', contractAddress],
    queryFn: () => getCreatorBalance(contractAddress),
    enabled: !!contractAddress,
    refetchInterval: 15000, // Refetch every 15 seconds
  });
};

/**
 * Hook to fetch total tips count
 */
export const useTotalTips = (contractAddress: string) => {
  return useQuery({
    queryKey: ['totalTips', contractAddress],
    queryFn: () => getTotalTips(contractAddress),
    enabled: !!contractAddress,
    refetchInterval: 30000,
  });
};

/**
 * Hook to fetch contract owner
 */
export const useContractOwner = (contractAddress: string) => {
  return useQuery({
    queryKey: ['contractOwner', contractAddress],
    queryFn: () => getOwner(contractAddress),
    enabled: !!contractAddress,
    staleTime: Infinity, // Owner doesn't change
  });
};

/**
 * Hook to fetch tip jar address for a creator
 */
export const useTipJarAddress = (creatorAddress: string, chainId: number) => {
  return useQuery({
    queryKey: ['tipJarAddress', creatorAddress, chainId],
    queryFn: () => getTipJarAddress(creatorAddress, chainId),
    enabled: !!creatorAddress && !!chainId,
    staleTime: 60000, // Cache for 1 minute
  });
};

/**
 * Hook to check if creator has a tip jar
 */
export const useHasTipJar = (creatorAddress: string, chainId: number) => {
  return useQuery({
    queryKey: ['hasTipJar', creatorAddress, chainId],
    queryFn: () => hasTipJar(creatorAddress, chainId),
    enabled: !!creatorAddress && !!chainId,
    staleTime: 60000,
  });
};
