import { useRecentTips } from '@/hooks/useContractRead';
import { Card, CardHeader, CardBody } from './ui/Card';
import { formatAddress } from '@/services/contractService';
import { useUIStore } from '@/store/uiStore';

interface TipsDisplayProps {
  contractAddress: string;
}

export const TipsDisplay = ({ contractAddress }: TipsDisplayProps) => {
  const { recentTipsCount } = useUIStore();
  const { data: tips, isLoading, error } = useRecentTips(contractAddress, recentTipsCount);

  if (isLoading) {
    return (
      <Card>
        <CardHeader title="Recent Tips" subtitle="Loading..." />
        <CardBody>
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="h-20 bg-coffee-100 rounded-lg"></div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardHeader title="Recent Tips" />
        <CardBody>
          <div className="text-center py-8">
            <p className="text-red-600">Error loading tips</p>
          </div>
        </CardBody>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader
        title="Recent Tips"
        subtitle={`${tips?.length || 0} most recent tips`}
      />
      <CardBody>
        {!tips || tips.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">☕</div>
            <p className="text-coffee-600 text-lg">No tips yet</p>
            <p className="text-coffee-500 text-sm mt-2">Be the first to send a tip!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {tips.map((tip, index) => (
              <div
                key={index}
                className="p-4 bg-gradient-to-r from-coffee-50 to-cream-50 rounded-lg border border-coffee-100 hover:shadow-coffee transition-all"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-coffee-400 rounded-full flex items-center justify-center text-white font-bold">
                      {tip.tipper.slice(2, 4).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-coffee-900">
                        {formatAddress(tip.tipper)}
                      </p>
                      <p className="text-xs text-coffee-600">
                        {tip.date.toLocaleDateString()} at {tip.date.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-coffee-700 text-lg">
                      {parseFloat(tip.amount).toFixed(4)} ETH
                    </p>
                    <p className="text-xs text-coffee-600">Season {tip.season}</p>
                  </div>
                </div>
                {tip.message && (
                  <div className="mt-2 p-3 bg-white rounded-md">
                    <p className="text-coffee-800 text-sm italic">"{tip.message}"</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </CardBody>
    </Card>
  );
};
