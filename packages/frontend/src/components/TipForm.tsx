import { useState } from 'react';
import { useAppKitAccount } from '@reown/appkit/react';
import { Card, CardHeader, CardBody } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Textarea } from './ui/Input';
import { useSendTip } from '@/hooks/useContractWrite';
import { MIN_TIP_AMOUNT, MAX_MESSAGE_LENGTH } from '@/config/contracts';

interface TipFormProps {
  contractAddress: string;
  creatorName?: string;
}

export const TipForm = ({ contractAddress, creatorName }: TipFormProps) => {
  const { isConnected } = useAppKitAccount();
  const [amount, setAmount] = useState(MIN_TIP_AMOUNT);
  const [message, setMessage] = useState('');

  const { mutate: sendTip, isPending } = useSendTip(contractAddress);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isConnected) {
      return;
    }

    if (parseFloat(amount) < parseFloat(MIN_TIP_AMOUNT)) {
      return;
    }

    sendTip(
      { amount, message },
      {
        onSuccess: () => {
          setMessage('');
          setAmount(MIN_TIP_AMOUNT);
        },
      }
    );
  };

  const quickAmounts = ['0.001', '0.005', '0.01', '0.05'];

  return (
    <Card>
      <CardHeader
        title={`Send a Tip${creatorName ? ` to ${creatorName}` : ''} ☕`}
        subtitle="Support with ETH on Base network"
      />
      <CardBody>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Amount Input */}
          <div>
            <Input
              label="Tip Amount (ETH)"
              type="number"
              step="0.001"
              min={MIN_TIP_AMOUNT}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder={MIN_TIP_AMOUNT}
              helperText={`Minimum ${MIN_TIP_AMOUNT} ETH`}
              required
            />

            {/* Quick Amount Buttons */}
            <div className="flex gap-2 mt-2">
              {quickAmounts.map((quickAmount) => (
                <button
                  key={quickAmount}
                  type="button"
                  onClick={() => setAmount(quickAmount)}
                  className={`
                    px-3 py-1 rounded-lg text-sm font-medium transition-all
                    ${
                      amount === quickAmount
                        ? 'bg-coffee-600 text-white'
                        : 'bg-coffee-100 text-coffee-700 hover:bg-coffee-200'
                    }
                  `}
                >
                  {quickAmount} ETH
                </button>
              ))}
            </div>
          </div>

          {/* Message Input */}
          <div>
            <Textarea
              label="Message (Optional)"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Leave a nice message for the creator..."
              maxLength={MAX_MESSAGE_LENGTH}
              rows={4}
              helperText={`${message.length}/${MAX_MESSAGE_LENGTH} characters`}
            />
          </div>

          {/* Submit Button */}
          {isConnected ? (
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              isLoading={isPending}
              disabled={
                isPending ||
                !amount ||
                parseFloat(amount) < parseFloat(MIN_TIP_AMOUNT)
              }
            >
              {isPending ? 'Sending Tip...' : `Send ${amount} ETH Tip ☕`}
            </Button>
          ) : (
            <div className="text-center p-4 bg-coffee-50 rounded-lg">
              <p className="text-coffee-700 mb-3">Connect your wallet to send tips</p>
            </div>
          )}
        </form>

        {/* Info Box */}
        <div className="mt-6 p-4 bg-cream-100 rounded-lg">
          <div className="flex items-start gap-2">
            <span className="text-2xl">ℹ️</span>
            <div className="text-sm text-coffee-800">
              <p className="font-medium mb-1">How it works:</p>
              <ul className="list-disc list-inside space-y-1 text-coffee-700">
                <li>Minimum tip: {MIN_TIP_AMOUNT} ETH</li>
                <li>Messages are limited to {MAX_MESSAGE_LENGTH} characters</li>
                <li>Tips are sent directly to the creator's contract</li>
                <li>All tips are public and stored on-chain</li>
              </ul>
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
};
