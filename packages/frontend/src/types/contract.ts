// Tip structure from smart contract
export interface Tip {
  tipper: string;
  amount: bigint;
  message: string;
  timestamp: bigint;
  season: bigint;
}

// Formatted tip for display
export interface FormattedTip {
  tipper: string;
  amount: string;
  message: string;
  timestamp: number;
  season: number;
  date: Date;
}

// Tip statistics from contract
export interface TipStats {
  totalAmount: bigint;
  averageTip: bigint;
  tipCount: bigint;
  uniqueTipperCount: bigint;
}

// Formatted statistics for display
export interface FormattedTipStats {
  totalAmount: string;
  averageTip: string;
  tipCount: number;
  uniqueTipperCount: number;
}

// Tipper information
export interface TipperInfo {
  address: string;
  totalAmount: bigint;
  tipCount: bigint;
}

// Formatted tipper info
export interface FormattedTipperInfo {
  address: string;
  totalAmount: string;
  tipCount: number;
}

// Season statistics
export interface SeasonStats {
  seasonTips: Tip[];
  seasonTotal: bigint;
}

// Contract addresses
export interface ContractAddresses {
  factory: string;
  sampleTipJar: string;
}

// Network configuration
export interface Network {
  id: number;
  name: string;
  rpcUrl: string;
  blockExplorer: string;
  nativeCurrency: {
    name: string;
    symbol: string;
    decimals: number;
  };
}

// Transaction status
export type TransactionStatus = 'idle' | 'pending' | 'success' | 'error';

// Form data for sending tips
export interface TipFormData {
  amount: string;
  message: string;
}
