# ☕ CoffeeTips Smart Contracts

Production-ready Solidity smart contracts for on-chain coffee tips on Base network. Built with security, gas optimization, and user experience in mind.

## 🚀 Deployed Contracts (Base Sepolia)

### ✅ Live on Base Sepolia Testnet

**CoffeeTipsFactory**:

- Address: `0xe2449453363Fff7339083eb3dC1673f43ab7b678`
- Status: ✅ Verified
- [View on BaseScan](https://sepolia.basescan.org/address/0xe2449453363Fff7339083eb3dC1673f43ab7b678)

**Sample CoffeeTips (Tip Jar)**:

- Address: `0xBF8978243103904B0856678d936DBeD69aeBDC77`
- Owner: `0xDf666C902386E1E57755f161a665A0ad04c4ee19`
- Status: ✅ Verified
- [View on BaseScan](https://sepolia.basescan.org/address/0xBF8978243103904B0856678d936DBeD69aeBDC77)

**Test Results**: ✅ 60/60 tests passing

## 📋 Table of Contents

- [Deployed Contracts](#-deployed-contracts-base-sepolia)
- [Features](#features)
- [Architecture](#architecture)
- [Installation](#installation)
- [Configuration](#configuration)
- [Testing](#testing)
- [Deployment](#deployment)
- [Usage](#usage)
- [Contract Verification](#contract-verification)
- [Security](#security)
- [Gas Optimization](#gas-optimization)
- [License](#license)

## Features

### Core Functionality

- **ETH Tips**: Accept tips with minimum 0.001 ETH threshold
- **Messages**: Attach optional messages (max 280 characters)
- **Secure Withdrawals**: Creator-only withdrawal with ReentrancyGuard
- **Statistics**: Comprehensive tip tracking and analytics
- **Pagination**: Efficient tip retrieval with pagination support
- **Events**: Full event logging for frontend integration

### Advanced Features

- **Factory Pattern**: Deploy individual tip jars for any creator
- **Leaderboard**: Track top tippers by amount
- **Seasons**: Organize tips into collection periods
- **Beneficiary**: Delegate tip collection to another address
- **Analytics**: Per-tipper statistics and aggregated data
- **Direct Transfers**: Accept direct ETH transfers via receive()

### Security Features

- **ReentrancyGuard**: Protection against reentrancy attacks
- **Access Control**: OpenZeppelin Ownable for admin functions
- **Input Validation**: Comprehensive checks on all inputs
- **CEI Pattern**: Checks-Effects-Interactions for safe state updates
- **Custom Errors**: Gas-efficient error handling
- **Emergency Functions**: Recovery mechanisms for edge cases

## Architecture

### Contracts

#### `CoffeeTips.sol`

The main tip jar contract for individual creators.

**Key Functions:**

- `sendTip(string message)` - Send a tip with optional message
- `withdrawBalance()` - Creator withdraws accumulated tips
- `getTips(uint256 start, uint256 end)` - Paginated tip retrieval
- `getRecentTips(uint256 count)` - Get recent tips (max 50)
- `getTipStats()` - Comprehensive statistics
- `getTopTippers(uint256 limit)` - Leaderboard data

#### `CoffeeTipsFactory.sol`

Factory contract for deploying tip jars.

**Key Functions:**

- `createTipJar()` - Deploy tip jar for msg.sender
- `createTipJarFor(address creator)` - Deploy tip jar for specific creator
- `getTipJar(address creator)` - Get creator's tip jar address
- `getTotalTipJars()` - Total number of deployed tip jars

### Contract Architecture Diagram

```
┌─────────────────────────────┐
│   CoffeeTipsFactory.sol     │
│  (Deploy & Track Tip Jars)  │
└──────────┬──────────────────┘
           │
           │ deploys
           ▼
┌─────────────────────────────┐
│      CoffeeTips.sol         │
│    (Individual Tip Jar)     │
├─────────────────────────────┤
│ - ReentrancyGuard           │
│ - Ownable                   │
│ - Tip Storage               │
│ - Statistics                │
│ - Leaderboard               │
│ - Seasons                   │
└─────────────────────────────┘
```

## Installation

### Prerequisites

- Node.js v18+ and npm/yarn
- Git

### Clone and Install

```bash
# Clone repository
git clone <your-repo-url>
cd coffee-tips/packages/contracts

# Install dependencies
npm install
```

### Dependencies

- `@openzeppelin/contracts` - ^5.0.0
- `hardhat` - ^2.19.0
- `ethers` - ^6.4.0

## Configuration

### 1. Environment Setup

Copy the example environment file:

```bash
cp .env.example .env
```

### 2. Configure Environment Variables

Edit `.env` with your values:

```env
# Your wallet private key (without 0x prefix)
PRIVATE_KEY=your_private_key_here

# RPC endpoints
BASE_RPC_URL=https://mainnet.base.org
BASE_SEPOLIA_RPC_URL=https://sepolia.base.org

# BaseScan API key for verification
BASESCAN_API_KEY=your_basescan_api_key

# Optional: Gas reporting
REPORT_GAS=true
```

**Getting API Keys:**

- BaseScan API Key: https://basescan.org/myapikey
- RPC URLs: Use public endpoints or get from [Alchemy](https://www.alchemy.com/) or [Infura](https://infura.io/)

### 3. Fund Your Wallet

Ensure your deployment wallet has ETH on the target network:

- **Base Sepolia (Testnet)**: Get free ETH from [Base Sepolia Faucet](https://www.coinbase.com/faucets/base-ethereum-goerli-faucet)
- **Base Mainnet**: Bridge ETH from Ethereum L1 via [Base Bridge](https://bridge.base.org/)

## 🧪 Testing

### Run Full Test Suite

```bash
npm test
```

### Run Tests with Coverage

```bash
npm run test:coverage
```

### Run Tests with Gas Reporting

```bash
REPORT_GAS=true npm test
```

### Test Results

The test suite includes 60+ comprehensive tests covering:

- ✅ Basic tip functionality
- ✅ Security (reentrancy, access control)
- ✅ Edge cases and error handling
- ✅ Statistics and leaderboard
- ✅ Factory pattern
- ✅ Season management
- ✅ Beneficiary delegation

Expected output:

```
  CoffeeTips
    ✓ Should accept tips with messages
    ✓ Should track statistics correctly
    ✓ Should prevent unauthorized withdrawals
    ... (60+ tests)

  60 passing (3s)
```

## Deployment

### Option 1: Deploy with Factory (Recommended)

Deploy the factory contract that allows anyone to create tip jars:

```bash
# Deploy to Base Sepolia (testnet)
npm run deploy:base-sepolia

# Deploy to Base Mainnet
npm run deploy:base
```

**Output:**

```
====================================
CoffeeTips Deployment Script
====================================
Network: baseSepolia
Deployer address: 0x...
Account balance: 0.1 ETH
====================================

✅ CoffeeTipsFactory deployed to: 0x...
✅ Sample CoffeeTips contract deployed to: 0x...
✅ Tip jar created via factory: 0x...
```

### Option 2: Deploy Standalone Tip Jar

Deploy a single tip jar for a specific creator:

```bash
# Deploy for yourself
npx hardhat run scripts/deploy-standalone.js --network baseSepolia

# Deploy for someone else
CREATOR_ADDRESS=0x... npx hardhat run scripts/deploy-standalone.js --network baseSepolia
```

### Local Development

Start a local Hardhat node and deploy:

```bash
# Terminal 1: Start local node
npm run node

# Terminal 2: Deploy to local network
npm run deploy
```

## ✅ Contract Verification

After deployment, verify your contracts on BaseScan for transparency:

### Verify Factory

```bash
npx hardhat verify --network baseSepolia <FACTORY_ADDRESS>
```

### Verify Tip Jar

```bash
npx hardhat verify --network baseSepolia <TIPJAR_ADDRESS> "<CREATOR_ADDRESS>"
```

Example:

```bash
npx hardhat verify --network baseSepolia 0x123... "0xabc..."
```

Once verified, users can interact with your contracts directly on BaseScan!

## 💡 Usage

### For Creators

#### 1. Deploy Your Tip Jar

Use the factory or standalone deployment:

```javascript
// Using factory
const factory = await ethers.getContractAt(
  "CoffeeTipsFactory",
  FACTORY_ADDRESS
);
const tx = await factory.createTipJar();
await tx.wait();
const myTipJar = await factory.getTipJar(myAddress);
```

#### 2. Share Your Tip Jar Address

Share the contract address with your supporters via:

- Social media bio
- Website/blog
- Content descriptions
- QR codes

#### 3. Withdraw Tips

```javascript
const tipJar = await ethers.getContractAt("CoffeeTips", TIP_JAR_ADDRESS);

// Check balance
const balance = await tipJar.getCreatorBalance();

// Withdraw
const tx = await tipJar.withdrawBalance();
await tx.wait();
```

### For Supporters

#### Send a Tip

```javascript
const tipJar = await ethers.getContractAt("CoffeeTips", TIP_JAR_ADDRESS);

// Send tip with message
const tx = await tipJar.sendTip("Love your content! ☕", {
  value: ethers.parseEther("0.005"), // 0.005 ETH
});
await tx.wait();
```

#### View Tips

```javascript
// Get recent tips
const recentTips = await tipJar.getRecentTips(10);

// Get statistics
const [totalAmount, averageTip, tipCount, uniqueTippers] =
  await tipJar.getTipStats();

// Get leaderboard
const [topTippers, amounts] = await tipJar.getTopTippers(10);
```

### Using Cast (Foundry CLI)

#### Send Tip

```bash
cast send <TIP_JAR_ADDRESS> \
  "sendTip(string)" "Great work! ☕" \
  --value 0.001ether \
  --rpc-url $BASE_SEPOLIA_RPC_URL \
  --private-key $PRIVATE_KEY
```

#### Check Balance

```bash
cast call <TIP_JAR_ADDRESS> \
  "getCreatorBalance()" \
  --rpc-url $BASE_SEPOLIA_RPC_URL
```

#### Withdraw (Creator Only)

```bash
cast send <TIP_JAR_ADDRESS> \
  "withdrawBalance()" \
  --rpc-url $BASE_SEPOLIA_RPC_URL \
  --private-key $CREATOR_PRIVATE_KEY
```

## 🔒 Security

### Audit Status

⚠️ **This contract has not been professionally audited.** Use at your own risk.

### Security Measures

1. **OpenZeppelin Libraries**: Uses battle-tested OpenZeppelin contracts
2. **ReentrancyGuard**: Prevents reentrancy attacks on withdrawals
3. **Access Control**: Only creator can withdraw funds
4. **Input Validation**: All inputs validated before processing
5. **CEI Pattern**: Follows Checks-Effects-Interactions pattern
6. **Custom Errors**: Gas-efficient error handling
7. **No Delegatecall**: No proxy patterns or delegatecalls
8. **Safe Transfers**: Uses low-level `call{}` with proper checks

### Reporting Vulnerabilities

If you discover a security vulnerability, please email: security@yourproject.com

## ⚡ Gas Optimization

The contracts are optimized for gas efficiency:

- ✅ **Custom Errors**: ~50% cheaper than require strings
- ✅ **Uint256 Packing**: Efficient storage layout
- ✅ **Calldata**: Use `calldata` for read-only function parameters
- ✅ **Short-circuit Logic**: Early validation to save gas
- ✅ **Indexed Events**: Efficient event filtering
- ✅ **Compiler Optimization**: `viaIR` enabled with 200 runs

### Estimated Gas Costs (Base Network)

| Operation             | Gas Cost   | USD (at 1 gwei, ETH=$2000) |
| --------------------- | ---------- | -------------------------- |
| Deploy Factory        | ~1,200,000 | ~$2.40                     |
| Create Tip Jar        | ~450,000   | ~$0.90                     |
| Send Tip (first time) | ~110,000   | ~$0.22                     |
| Send Tip (repeat)     | ~85,000    | ~$0.17                     |
| Withdraw              | ~35,000    | ~$0.07                     |

_Note: Base network has significantly lower gas costs than Ethereum mainnet_

## 📊 Contract Statistics

```solidity
// Constants
MIN_TIP_AMOUNT = 0.001 ETH
MAX_MESSAGE_LENGTH = 280 characters
MAX_TIPS_PER_QUERY = 50 tips
```

## Development

### Compile Contracts

```bash
npm run compile
```

### Clean Artifacts

```bash
npm run clean
```

### Format Code

```bash
npx prettier --write 'contracts/**/*.sol'
```

## Project Structure

```
packages/contracts/
├── contracts/
│   ├── CoffeeTips.sol          # Main tip jar contract
│   └── CoffeeTipsFactory.sol   # Factory for deploying tip jars
├── scripts/
│   ├── deploy.js               # Main deployment script
│   └── deploy-standalone.js    # Standalone tip jar deployment
├── test/
│   ├── CoffeeTips.test.js      # Comprehensive test suite
│   └── CoffeeTipsFactory.test.js
├── hardhat.config.js           # Hardhat configuration
├── package.json                # Dependencies and scripts
└── README.md                   # This file
```

## 🌐 Network Information

### Base Sepolia (Testnet)

- **Chain ID**: 84532
- **RPC**: https://sepolia.base.org
- **Explorer**: https://sepolia.basescan.org
- **Faucet**: https://www.coinbase.com/faucets/base-ethereum-goerli-faucet

### Base Mainnet

- **Chain ID**: 8453
- **RPC**: https://mainnet.base.org
- **Explorer**: https://basescan.org
- **Bridge**: https://bridge.base.org

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with [Hardhat](https://hardhat.org/)
- Security from [OpenZeppelin](https://www.openzeppelin.com/)
- Deployed on [Base](https://base.org/)

## 📞 Support

- **Documentation**: [Link to your docs]
- **Discord**: [Your Discord invite]
- **Twitter**: [@YourTwitter]
- **Email**: support@yourproject.com

---

**Built with ❤️ for the creator economy on Base**

☕ **Support this project by tipping: `<YOUR_TIP_JAR_ADDRESS>`**
