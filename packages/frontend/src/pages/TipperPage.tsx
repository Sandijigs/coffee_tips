import { useState } from 'react';
import { TipForm } from '@/components/TipForm';
import { TipsDisplay } from '@/components/TipsDisplay';
import { Card, CardBody } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { CONTRACT_ADDRESSES } from '@/config/contracts';
import { useTipStats } from '@/hooks/useContractRead';

export const TipperPage = () => {
  const [customAddress, setCustomAddress] = useState('');
  const [activeAddress, setActiveAddress] = useState(
    CONTRACT_ADDRESSES.baseSepolia.sampleTipJar
  );

  const { data: stats } = useTipStats(activeAddress);

  const handleSetCustomAddress = () => {
    if (customAddress && customAddress.startsWith('0x')) {
      setActiveAddress(customAddress);
    }
  };

  const useDefaultAddress = () => {
    setActiveAddress(CONTRACT_ADDRESSES.baseSepolia.sampleTipJar);
    setCustomAddress('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-white to-coffee-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-display font-bold text-coffee-900 mb-3">
            ☕ CoffeeTips
          </h1>
          <p className="text-xl text-coffee-600">
            Support your favorite creators with onchain tips
          </p>
        </div>

        {/* Tip Jar Selector */}
        <Card className="mb-8">
          <CardBody>
            <div className="flex flex-col md:flex-row gap-4 items-end">
              <div className="flex-1">
                <Input
                  label="Tip Jar Address"
                  value={customAddress}
                  onChange={(e) => setCustomAddress(e.target.value)}
                  placeholder="0x... or use default"
                  helperText="Enter a tip jar contract address to send tips"
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleSetCustomAddress} variant="primary">
                  Use Address
                </Button>
                {activeAddress !== CONTRACT_ADDRESSES.baseSepolia.sampleTipJar && (
                  <Button onClick={useDefaultAddress} variant="outline">
                    Use Default
                  </Button>
                )}
              </div>
            </div>

            {/* Active Address Display */}
            <div className="mt-4 p-3 bg-coffee-50 rounded-lg">
              <p className="text-sm text-coffee-600 mb-1">Active Tip Jar:</p>
              <p className="font-mono text-sm text-coffee-900 break-all">{activeAddress}</p>
            </div>
          </CardBody>
        </Card>

        {/* Statistics Banner */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card>
              <CardBody className="text-center">
                <p className="text-coffee-600 text-sm">Total Tips</p>
                <p className="text-2xl font-bold text-coffee-900 mt-1">
                  {stats.tipCount}
                </p>
              </CardBody>
            </Card>
            <Card>
              <CardBody className="text-center">
                <p className="text-coffee-600 text-sm">Total Amount</p>
                <p className="text-2xl font-bold text-coffee-900 mt-1">
                  {parseFloat(stats.totalAmount).toFixed(4)} ETH
                </p>
              </CardBody>
            </Card>
            <Card>
              <CardBody className="text-center">
                <p className="text-coffee-600 text-sm">Unique Tippers</p>
                <p className="text-2xl font-bold text-coffee-900 mt-1">
                  {stats.uniqueTipperCount}
                </p>
              </CardBody>
            </Card>
          </div>
        )}

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <TipForm contractAddress={activeAddress} />
          </div>
          <div>
            <TipsDisplay contractAddress={activeAddress} />
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-12 text-center">
          <Card>
            <CardBody>
              <h2 className="text-2xl font-display font-bold text-coffee-900 mb-4">
                How CoffeeTips Works
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div>
                  <div className="text-4xl mb-3">🔗</div>
                  <h3 className="font-bold text-coffee-900 mb-2">1. Connect Wallet</h3>
                  <p className="text-coffee-700 text-sm">
                    Connect your Ethereum wallet to the Base network
                  </p>
                </div>
                <div>
                  <div className="text-4xl mb-3">☕</div>
                  <h3 className="font-bold text-coffee-900 mb-2">2. Send Tip</h3>
                  <p className="text-coffee-700 text-sm">
                    Choose an amount and leave a message for the creator
                  </p>
                </div>
                <div>
                  <div className="text-4xl mb-3">✅</div>
                  <h3 className="font-bold text-coffee-900 mb-2">3. Onchain Forever</h3>
                  <p className="text-coffee-700 text-sm">
                    Your tip is stored permanently on the blockchain
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};
