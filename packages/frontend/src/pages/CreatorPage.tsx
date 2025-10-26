import { useState } from 'react';
import { useAppKitAccount, useAppKitNetwork } from '@reown/appkit/react';
import { CreatorDashboard } from '@/components/CreatorDashboard';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { WalletConnect } from '@/components/WalletConnect';
import { useHasTipJar, useTipJarAddress } from '@/hooks/useContractRead';
import { useCreateTipJar } from '@/hooks/useContractWrite';
import { CONTRACT_ADDRESSES } from '@/config/contracts';

export const CreatorPage = () => {
  const { address, isConnected } = useAppKitAccount();
  const { chainId } = useAppKitNetwork();
  const [customAddress, setCustomAddress] = useState('');

  const { data: hasTipJar, isLoading: checkingTipJar } = useHasTipJar(
    address || '',
    chainId || 84532
  );
  const { data: tipJarAddress } = useTipJarAddress(address || '', chainId || 84532);
  const { mutate: createTipJar, isPending: creating } = useCreateTipJar(chainId || 84532);

  const activeTipJar = customAddress || tipJarAddress || '';

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cream-50 via-white to-coffee-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardHeader
            title="Creator Dashboard"
            subtitle="Connect your wallet to continue"
          />
          <CardBody>
            <div className="text-center space-y-4">
              <div className="text-6xl">👨‍💼</div>
              <p className="text-coffee-700">
                Connect your wallet to access your creator dashboard and manage your tips.
              </p>
              <WalletConnect />
            </div>
          </CardBody>
        </Card>
      </div>
    );
  }

  if (checkingTipJar) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cream-50 via-white to-coffee-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">☕</div>
          <p className="text-coffee-700">Checking for your tip jar...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-white to-coffee-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-display font-bold text-coffee-900">
              Creator Dashboard
            </h1>
            <p className="text-coffee-600 mt-1">Manage your tips and track earnings</p>
          </div>
          <WalletConnect />
        </div>

        {/* Tip Jar Status */}
        {!hasTipJar && !customAddress ? (
          <Card className="mb-8">
            <CardBody>
              <div className="text-center py-8">
                <div className="text-6xl mb-4">🎯</div>
                <h2 className="text-2xl font-bold text-coffee-900 mb-2">
                  Create Your Tip Jar
                </h2>
                <p className="text-coffee-700 mb-6 max-w-md mx-auto">
                  You don't have a tip jar yet. Create one now to start receiving tips from
                  your supporters!
                </p>
                <Button
                  onClick={() => createTipJar()}
                  variant="primary"
                  size="lg"
                  isLoading={creating}
                >
                  {creating ? 'Creating Tip Jar...' : 'Create Tip Jar'}
                </Button>

                <div className="mt-8 pt-8 border-t border-coffee-100">
                  <p className="text-coffee-600 text-sm mb-3">
                    Or use an existing tip jar address:
                  </p>
                  <div className="flex gap-2 max-w-md mx-auto">
                    <Input
                      value={customAddress}
                      onChange={(e) => setCustomAddress(e.target.value)}
                      placeholder="0x..."
                    />
                    <Button
                      onClick={() => {}}
                      variant="outline"
                      disabled={!customAddress.startsWith('0x')}
                    >
                      Use
                    </Button>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        ) : (
          <>
            {/* Tip Jar Info */}
            <Card className="mb-8 bg-gradient-to-r from-coffee-600 to-coffee-700 text-white">
              <CardBody>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-coffee-200 text-sm font-medium">Your Tip Jar</p>
                    <p className="font-mono text-lg mt-1 break-all">{activeTipJar}</p>
                  </div>
                  <div className="text-5xl opacity-30">📦</div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button
                    onClick={() => {
                      navigator.clipboard.writeText(activeTipJar);
                    }}
                    variant="secondary"
                    size="sm"
                  >
                    Copy Address
                  </Button>
                  <Button
                    onClick={() => {
                      window.open(
                        `${window.location.origin}?tipjar=${activeTipJar}`,
                        '_blank'
                      );
                    }}
                    variant="secondary"
                    size="sm"
                  >
                    Share Link
                  </Button>
                </div>
              </CardBody>
            </Card>

            {/* Dashboard */}
            <CreatorDashboard contractAddress={activeTipJar} />
          </>
        )}

        {/* Default Tip Jar Info */}
        {!hasTipJar && (
          <Card className="mt-8">
            <CardHeader title="Demo Tip Jar" />
            <CardBody>
              <p className="text-coffee-700 mb-4">
                Want to try it out first? Use our sample tip jar:
              </p>
              <p className="font-mono text-sm bg-coffee-50 p-3 rounded-lg break-all">
                {CONTRACT_ADDRESSES.baseSepolia.sampleTipJar}
              </p>
              <Button
                onClick={() => setCustomAddress(CONTRACT_ADDRESSES.baseSepolia.sampleTipJar)}
                variant="outline"
                className="mt-4"
              >
                View Sample Tip Jar
              </Button>
            </CardBody>
          </Card>
        )}
      </div>
    </div>
  );
};
