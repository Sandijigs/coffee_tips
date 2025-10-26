import { useAppKitAccount } from '@reown/appkit/react';
import { Card, CardHeader, CardBody, CardFooter } from './ui/Card';
import { Button } from './ui/Button';
import {
  useTipStats,
  useCreatorBalance,
  useContractOwner,
  useTopTippers,
} from '@/hooks/useContractRead';
import { useWithdrawBalance } from '@/hooks/useContractWrite';
import { formatAddress, openInExplorer } from '@/services/contractService';

interface CreatorDashboardProps {
  contractAddress: string;
}

export const CreatorDashboard = ({ contractAddress }: CreatorDashboardProps) => {
  const { address } = useAppKitAccount();
  const { data: owner } = useContractOwner(contractAddress);
  const { data: balance, isLoading: balanceLoading } = useCreatorBalance(contractAddress);
  const { data: stats, isLoading: statsLoading } = useTipStats(contractAddress);
  const { data: topTippers } = useTopTippers(contractAddress, 5);
  const { mutate: withdraw, isPending: withdrawPending } = useWithdrawBalance(contractAddress);

  const isOwner = address?.toLowerCase() === owner?.toLowerCase();

  if (!isOwner) {
    return (
      <Card>
        <CardBody>
          <div className="text-center py-8">
            <p className="text-coffee-600">
              Connect with the creator wallet to access the dashboard
            </p>
          </div>
        </CardBody>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Balance Card */}
      <Card className="bg-gradient-to-br from-coffee-600 to-coffee-800 text-white">
        <CardBody>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-coffee-200 text-sm font-medium">Available Balance</p>
              <p className="text-4xl font-bold mt-2">
                {balanceLoading ? '...' : `${parseFloat(balance || '0').toFixed(4)} ETH`}
              </p>
            </div>
            <div className="text-6xl opacity-20">💰</div>
          </div>
          <CardFooter className="border-coffee-500">
            <Button
              onClick={() => withdraw()}
              variant="secondary"
              fullWidth
              isLoading={withdrawPending}
              disabled={withdrawPending || parseFloat(balance || '0') === 0}
            >
              {withdrawPending ? 'Withdrawing...' : 'Withdraw Balance'}
            </Button>
          </CardFooter>
        </CardBody>
      </Card>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardBody className="text-center">
            <p className="text-coffee-600 text-sm font-medium">Total Tips</p>
            <p className="text-3xl font-bold text-coffee-900 mt-2">
              {statsLoading ? '...' : stats?.tipCount || 0}
            </p>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="text-center">
            <p className="text-coffee-600 text-sm font-medium">Unique Tippers</p>
            <p className="text-3xl font-bold text-coffee-900 mt-2">
              {statsLoading ? '...' : stats?.uniqueTipperCount || 0}
            </p>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="text-center">
            <p className="text-coffee-600 text-sm font-medium">Average Tip</p>
            <p className="text-3xl font-bold text-coffee-900 mt-2">
              {statsLoading
                ? '...'
                : `${parseFloat(stats?.averageTip || '0').toFixed(4)} ETH`}
            </p>
          </CardBody>
        </Card>
      </div>

      {/* Total Earned Card */}
      <Card>
        <CardHeader title="Total Earned" />
        <CardBody>
          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg">
            <div>
              <p className="text-green-800 font-medium">All-Time Earnings</p>
              <p className="text-2xl font-bold text-green-900 mt-1">
                {statsLoading
                  ? '...'
                  : `${parseFloat(stats?.totalAmount || '0').toFixed(4)} ETH`}
              </p>
            </div>
            <div className="text-4xl">🎉</div>
          </div>
        </CardBody>
      </Card>

      {/* Top Tippers Leaderboard */}
      <Card>
        <CardHeader title="Top Supporters" subtitle="Your biggest supporters" />
        <CardBody>
          {!topTippers || topTippers.length === 0 ? (
            <p className="text-center text-coffee-600 py-4">No tippers yet</p>
          ) : (
            <div className="space-y-2">
              {topTippers.map((tipper, index) => (
                <div
                  key={tipper.address}
                  className="flex items-center justify-between p-3 bg-coffee-50 rounded-lg hover:bg-coffee-100 transition-all cursor-pointer"
                  onClick={() => openInExplorer(tipper.address, 84532)}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`
                        w-8 h-8 rounded-full flex items-center justify-center font-bold text-white
                        ${index === 0 ? 'bg-yellow-500' : ''}
                        ${index === 1 ? 'bg-gray-400' : ''}
                        ${index === 2 ? 'bg-orange-600' : ''}
                        ${index > 2 ? 'bg-coffee-400' : ''}
                      `}
                    >
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-coffee-900">
                        {formatAddress(tipper.address)}
                      </p>
                    </div>
                  </div>
                  <p className="font-bold text-coffee-700">
                    {parseFloat(tipper.totalAmount).toFixed(4)} ETH
                  </p>
                </div>
              ))}
            </div>
          )}
        </CardBody>
      </Card>

      {/* Contract Info */}
      <Card>
        <CardHeader title="Contract Information" />
        <CardBody>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-coffee-600">Contract Address:</span>
              <button
                onClick={() => openInExplorer(contractAddress, 84532)}
                className="text-coffee-700 hover:text-coffee-900 font-mono hover:underline"
              >
                {formatAddress(contractAddress)}
              </button>
            </div>
            <div className="flex justify-between">
              <span className="text-coffee-600">Owner:</span>
              <span className="text-coffee-900 font-mono">
                {formatAddress(owner || '')}
              </span>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};
