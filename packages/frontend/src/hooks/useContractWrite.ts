import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';
import {
  sendTip,
  withdrawBalance,
  createTipJar,
  startNewSeason,
  setBeneficiary,
} from '@/services/contractService';

/**
 * Hook to send a tip
 */
export const useSendTip = (contractAddress: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ amount, message }: { amount: string; message: string }) =>
      sendTip(contractAddress, amount, message),
    onSuccess: () => {
      toast.success('Tip sent successfully! ☕');
      // Invalidate related queries to refetch data
      queryClient.invalidateQueries({ queryKey: ['recentTips', contractAddress] });
      queryClient.invalidateQueries({ queryKey: ['tipStats', contractAddress] });
      queryClient.invalidateQueries({ queryKey: ['topTippers', contractAddress] });
      queryClient.invalidateQueries({ queryKey: ['totalTips', contractAddress] });
      queryClient.invalidateQueries({ queryKey: ['creatorBalance', contractAddress] });
    },
    onError: (error: any) => {
      console.error('Send tip error:', error);
      const errorMessage = error?.reason || error?.message || 'Failed to send tip';
      toast.error(errorMessage);
    },
  });
};

/**
 * Hook to withdraw balance
 */
export const useWithdrawBalance = (contractAddress: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => withdrawBalance(contractAddress),
    onSuccess: () => {
      toast.success('Withdrawal successful! 💰');
      queryClient.invalidateQueries({ queryKey: ['creatorBalance', contractAddress] });
    },
    onError: (error: any) => {
      console.error('Withdrawal error:', error);
      const errorMessage = error?.reason || error?.message || 'Failed to withdraw';
      toast.error(errorMessage);
    },
  });
};

/**
 * Hook to create a new tip jar
 */
export const useCreateTipJar = (chainId: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => createTipJar(chainId),
    onSuccess: (tipJarAddress) => {
      toast.success(`Tip jar created! ${tipJarAddress}`);
      queryClient.invalidateQueries({ queryKey: ['hasTipJar'] });
      queryClient.invalidateQueries({ queryKey: ['tipJarAddress'] });
    },
    onError: (error: any) => {
      console.error('Create tip jar error:', error);
      const errorMessage = error?.reason || error?.message || 'Failed to create tip jar';
      toast.error(errorMessage);
    },
  });
};

/**
 * Hook to start a new season
 */
export const useStartNewSeason = (contractAddress: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => startNewSeason(contractAddress),
    onSuccess: () => {
      toast.success('New season started! 🎉');
      queryClient.invalidateQueries({ queryKey: ['recentTips', contractAddress] });
      queryClient.invalidateQueries({ queryKey: ['tipStats', contractAddress] });
    },
    onError: (error: any) => {
      console.error('Start season error:', error);
      const errorMessage = error?.reason || error?.message || 'Failed to start new season';
      toast.error(errorMessage);
    },
  });
};

/**
 * Hook to set beneficiary
 */
export const useSetBeneficiary = (contractAddress: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (beneficiaryAddress: string) =>
      setBeneficiary(contractAddress, beneficiaryAddress),
    onSuccess: () => {
      toast.success('Beneficiary updated! ✅');
      queryClient.invalidateQueries({ queryKey: ['contractOwner', contractAddress] });
    },
    onError: (error: any) => {
      console.error('Set beneficiary error:', error);
      const errorMessage = error?.reason || error?.message || 'Failed to set beneficiary';
      toast.error(errorMessage);
    },
  });
};
