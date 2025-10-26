// Contract addresses for different networks
export const CONTRACT_ADDRESSES = {
  baseSepolia: {
    factory: '0xe2449453363Fff7339083eb3dC1673f43ab7b678',
    sampleTipJar: '0xBF8978243103904B0856678d936DBeD69aeBDC77',
  },
  base: {
    factory: '', // Add mainnet address after deployment
    sampleTipJar: '',
  },
} as const;

// Network configuration
export const NETWORKS = {
  baseSepolia: {
    id: 84532,
    name: 'Base Sepolia',
    rpcUrl: 'https://sepolia.base.org',
    blockExplorer: 'https://sepolia.basescan.org',
    nativeCurrency: {
      name: 'Ethereum',
      symbol: 'ETH',
      decimals: 18,
    },
  },
  base: {
    id: 8453,
    name: 'Base',
    rpcUrl: 'https://mainnet.base.org',
    blockExplorer: 'https://basescan.org',
    nativeCurrency: {
      name: 'Ethereum',
      symbol: 'ETH',
      decimals: 18,
    },
  },
} as const;

// Minimum tip amount (0.001 ETH)
export const MIN_TIP_AMOUNT = '0.001';
export const MAX_MESSAGE_LENGTH = 280;

// ABIs
export const COFFEE_TIPS_ABI = [
  'function sendTip(string memory message) external payable',
  'function withdrawBalance() external',
  'function getTips(uint256 startIndex, uint256 endIndex) external view returns (tuple(address tipper, uint256 amount, string message, uint256 timestamp, uint256 season)[])',
  'function getRecentTips(uint256 count) external view returns (tuple(address tipper, uint256 amount, string message, uint256 timestamp, uint256 season)[])',
  'function getCreatorBalance() external view returns (uint256)',
  'function getTotalTips() external view returns (uint256)',
  'function getTipStats() external view returns (uint256 totalAmount, uint256 averageTip, uint256 tipCount, uint256 uniqueTipperCount)',
  'function getTopTippers(uint256 limit) external view returns (address[] memory topTippers, uint256[] memory amounts)',
  'function getTipperStats(address tipper) external view returns (uint256 totalAmount, uint256 tipCount)',
  'function getCurrentSeasonStats() external view returns (tuple(address tipper, uint256 amount, string message, uint256 timestamp, uint256 season)[] seasonTips, uint256 seasonTotal)',
  'function owner() external view returns (address)',
  'function currentSeason() external view returns (uint256)',
  'function beneficiary() external view returns (address)',
  'function startNewSeason() external',
  'function setBeneficiary(address _beneficiary) external',
  'event TipReceived(address indexed tipper, uint256 amount, string message, uint256 timestamp, uint256 indexed season, uint256 tipIndex)',
  'event Withdrawal(address indexed creator, address indexed recipient, uint256 amount, uint256 timestamp)',
] as const;

export const FACTORY_ABI = [
  'function createTipJar() external returns (address tipJar)',
  'function createTipJarFor(address creator) external returns (address tipJar)',
  'function getTipJar(address creator) external view returns (address)',
  'function getTotalTipJars() external view returns (uint256)',
  'function getTipJars(uint256 startIndex, uint256 endIndex) external view returns (address[] memory)',
  'function hasTipJar(address creator) external view returns (bool)',
  'function isTipJar(address) external view returns (bool)',
  'event TipJarCreated(address indexed creator, address indexed tipJar, uint256 timestamp)',
] as const;

// Default network
export const DEFAULT_NETWORK = NETWORKS.baseSepolia;
export const DEFAULT_CHAIN_ID = NETWORKS.baseSepolia.id;
