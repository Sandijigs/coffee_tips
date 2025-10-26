import { useAppKit, useAppKitAccount, useAppKitNetwork } from '@reown/appkit/react';
import { Button } from './ui/Button';
import { formatAddress } from '@/services/contractService';
import { DEFAULT_CHAIN_ID } from '@/config/contracts';

export const WalletConnect = () => {
  const { open } = useAppKit();
  const { address, isConnected } = useAppKitAccount();
  const { chainId } = useAppKitNetwork();

  const isCorrectNetwork = chainId === DEFAULT_CHAIN_ID;

  if (!isConnected) {
    return (
      <Button onClick={() => open()} variant="primary">
        Connect Wallet
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-3">
      {!isCorrectNetwork && (
        <div className="px-3 py-1 bg-red-100 text-red-700 rounded-lg text-sm">
          Wrong Network
        </div>
      )}
      <Button onClick={() => open()} variant="outline" size="sm">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span>{formatAddress(address || '')}</span>
        </div>
      </Button>
    </div>
  );
};
