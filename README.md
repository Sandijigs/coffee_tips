# ☕ CoffeeTips - Onchain Creator Tips

A complete Web3 tipping platform built on Base network. Support your favorite creators with onchain tips!

## 🚀 Deployed & Live on Base Sepolia

### Smart Contracts ✅

**CoffeeTipsFactory**:
- Address: `0xe2449453363Fff7339083eb3dC1673f43ab7b678`
- [View on BaseScan](https://sepolia.basescan.org/address/0xe2449453363Fff7339083eb3dC1673f43ab7b678)
- Status: ✅ Verified

**Sample Tip Jar**:
- Address: `0xBF8978243103904B0856678d936DBeD69aeBDC77`
- [View on BaseScan](https://sepolia.basescan.org/address/0xBF8978243103904B0856678d936DBeD69aeBDC77)
- Status: ✅ Verified

**Test Results**: ✅ 60/60 tests passing

### Frontend Application ✅

Complete React + TypeScript frontend ready to deploy!

---

## 📦 What's Included

This is a complete monorepo with:

### 1. Smart Contracts (`/packages/contracts`)
- ✅ Production-ready Solidity contracts
- ✅ Deployed and verified on Base Sepolia
- ✅ Comprehensive test suite (60+ tests)
- ✅ Gas optimized
- ✅ OpenZeppelin security

### 2. Frontend Application (`/packages/frontend`)
- ✅ Modern React 18 + TypeScript
- ✅ Beautiful Tailwind CSS design
- ✅ Reown AppKit wallet integration
- ✅ Real-time updates with React Query
- ✅ Fully responsive UI

---

## ✨ Features

### For Tippers (Supporters)
- 💰 Send ETH tips (minimum 0.001 ETH)
- 💬 Add messages (up to 280 characters)
- 📊 View tip history and statistics
- 🏆 See top supporters leaderboard
- 🔗 Connect with any Web3 wallet

### For Creators
- 📦 Create your own tip jar contract
- 💰 Withdraw accumulated tips anytime
- 📈 Track comprehensive statistics:
  - Total tips received
  - Average tip amount
  - Unique supporters
  - All-time earnings
- 🏆 View top supporters
- 🔗 Share tip jar link

---

## 🚀 Quick Start

### Smart Contracts

```bash
cd packages/contracts

# Install dependencies
npm install

# Run tests
npm test

# Deploy to Base Sepolia
npm run deploy:base-sepolia

# Verify contracts
npx hardhat verify --network baseSepolia <CONTRACT_ADDRESS>
```

[Full Smart Contract Documentation →](packages/contracts/README.md)

### Frontend

```bash
cd packages/frontend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Add your Reown Project ID to .env

# Start development server
npm run dev
```

[Full Frontend Documentation →](packages/frontend/README.md)

---

## 🏗️ Architecture

### Smart Contracts

```
CoffeeTipsFactory
├── Deploy tip jars for creators
├── Track all deployments
└── Support any Ethereum address

CoffeeTips (Individual Tip Jar)
├── Accept ETH tips with messages
├── Track statistics and history
├── Leaderboard functionality
├── Creator withdrawal
└── Season management
```

**Security**:
- ReentrancyGuard (reentrancy protection)
- Ownable (access control)
- Input validation
- Safe ETH transfers
- Custom errors (gas optimized)

### Frontend

```
React App
├── Wallet Connection (Reown AppKit)
├── Tip Sending Interface
├── Creator Dashboard
├── Real-time Statistics
└── Responsive Design
```

**Tech Stack**:
- React 18 + TypeScript
- Tailwind CSS (coffee theme)
- ethers.js v6
- TanStack Query
- Zustand
- React Router v6

---

## 📊 Project Structure

```
coffee-tips/
├── packages/
│   ├── contracts/              # Smart contracts
│   │   ├── contracts/
│   │   │   ├── CoffeeTips.sol
│   │   │   └── CoffeeTipsFactory.sol
│   │   ├── test/               # Test suite
│   │   ├── scripts/            # Deployment scripts
│   │   └── README.md
│   │
│   └── frontend/               # React frontend
│       ├── src/
│       │   ├── components/     # React components
│       │   ├── hooks/          # Custom hooks
│       │   ├── pages/          # Page components
│       │   ├── services/       # Contract services
│       │   ├── config/         # Configuration
│       │   └── types/          # TypeScript types
│       └── README.md
│
├── README.md                   # This file
└── FRONTEND_COMPLETE.md        # Frontend summary
```

---

## 🌐 Network Information

### Base Sepolia (Testnet)
- **Chain ID**: 84532
- **RPC URL**: https://sepolia.base.org
- **Explorer**: https://sepolia.basescan.org
- **Faucet**: [Get Test ETH](https://www.coinbase.com/faucets/base-ethereum-goerli-faucet)

### Base Mainnet (Production)
- **Chain ID**: 8453
- **RPC URL**: https://mainnet.base.org
- **Explorer**: https://basescan.org

---

## 🎯 Usage Examples

### Send a Tip (Using Frontend)

1. Visit the frontend app
2. Connect your wallet
3. Enter tip amount (min 0.001 ETH)
4. Add optional message
5. Click "Send Tip"
6. Confirm transaction

### Send a Tip (Using Cast)

```bash
cast send 0xBF8978243103904B0856678d936DBeD69aeBDC77 \
  "sendTip(string)" "Thanks for the great content! ☕" \
  --value 0.001ether \
  --rpc-url https://sepolia.base.org \
  --private-key $PRIVATE_KEY
```

### Create Your Own Tip Jar

```bash
# Using the factory contract
cast send 0xe2449453363Fff7339083eb3dC1673f43ab7b678 \
  "createTipJar()" \
  --rpc-url https://sepolia.base.org \
  --private-key $PRIVATE_KEY
```

### Withdraw Tips (Creator Only)

```bash
cast send <YOUR_TIPJAR_ADDRESS> \
  "withdrawBalance()" \
  --rpc-url https://sepolia.base.org \
  --private-key $CREATOR_PRIVATE_KEY
```

---

## 🔐 Security

### Smart Contracts
- ✅ OpenZeppelin libraries (battle-tested)
- ✅ ReentrancyGuard protection
- ✅ Access control (Ownable)
- ✅ Input validation
- ✅ Safe ETH transfers
- ✅ Gas optimized (custom errors)
- ✅ 60+ test cases
- ✅ Verified on BaseScan

### Frontend
- ✅ Client-side only
- ✅ No private key exposure
- ✅ Secure wallet connections
- ✅ Transaction simulation
- ✅ Error handling

**Note**: Contracts have not been professionally audited. Use at your own risk.

---

## 📈 Statistics

### Smart Contracts
- **Lines of Code**: ~600
- **Test Coverage**: 60+ tests
- **Gas Optimized**: Custom errors, efficient storage
- **Verification**: ✅ Complete

### Frontend
- **Lines of Code**: ~3,500+
- **Components**: 12
- **Pages**: 2
- **Custom Hooks**: 8+
- **Type Safety**: 100% TypeScript

---

## 🚀 Deployment

### Deploy Contracts to Base Mainnet

1. Update `.env` with mainnet RPC and API key
2. Ensure wallet has ETH on Base mainnet
3. Deploy:
   ```bash
   cd packages/contracts
   npm run deploy:base
   ```
4. Verify:
   ```bash
   npx hardhat verify --network base <CONTRACT_ADDRESS>
   ```

### Deploy Frontend

**Vercel**:
```bash
cd packages/frontend
vercel
```

**Netlify**:
```bash
cd packages/frontend
netlify deploy --prod
```

Set environment variable: `VITE_REOWN_PROJECT_ID=your_project_id`

---

## 📚 Documentation

- [Smart Contracts README](packages/contracts/README.md)
- [Frontend README](packages/frontend/README.md)
- [Frontend Setup Guide](packages/frontend/SETUP_GUIDE.md)
- [Deployment Information](packages/contracts/DEPLOYMENT_INFO.md)
- [Verified Contracts Info](packages/contracts/VERIFIED_CONTRACTS.md)
- [Frontend Complete Summary](FRONTEND_COMPLETE.md)

---

## 🛠️ Development

### Prerequisites
- Node.js 18+
- npm or yarn
- Git

### Install All Dependencies

```bash
# Install contract dependencies
cd packages/contracts && npm install

# Install frontend dependencies
cd ../frontend && npm install
```

### Run Tests

```bash
# Smart contract tests
cd packages/contracts
npm test

# Frontend type checking
cd packages/frontend
npm run type-check
```

### Start Development

```bash
# Terminal 1: Start frontend
cd packages/frontend
npm run dev

# Terminal 2: Run local blockchain (optional)
cd packages/contracts
npx hardhat node
```

---

## 🎨 Customization

### Update Contract Addresses

Edit `packages/frontend/src/config/contracts.ts`:
```typescript
export const CONTRACT_ADDRESSES = {
  base: {
    factory: 'YOUR_MAINNET_FACTORY',
    sampleTipJar: 'YOUR_MAINNET_TIPJAR',
  },
};
```

### Customize Theme

Edit `packages/frontend/tailwind.config.js`:
```javascript
colors: {
  coffee: { /* your colors */ },
  cream: { /* your colors */ },
}
```

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to your branch
5. Open a Pull Request

---

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

---

## 🆘 Support

- 📖 Check documentation in respective packages
- 🐛 [Report bugs](https://github.com/yourusername/coffee-tips/issues)
- 💬 Join [Base Discord](https://discord.gg/base)
- 🌐 Visit [Base docs](https://docs.base.org)

---

## 🙏 Acknowledgments

- Built with [Hardhat](https://hardhat.org/)
- Security from [OpenZeppelin](https://www.openzeppelin.com/)
- Frontend powered by [React](https://react.dev/)
- Wallet integration via [Reown AppKit](https://reown.com/)
- Deployed on [Base](https://base.org/)

---

## 📞 Connect

- Twitter: [@YourTwitter]
- Discord: [Your Discord]
- Website: [yourwebsite.com]

---

**Built with ❤️ for the creator economy on Base**

☕ **Try it now**: Send a tip to `0xBF8978243103904B0856678d936DBeD69aeBDC77`

---

## 🎯 Quick Links

- [View Factory on BaseScan](https://sepolia.basescan.org/address/0xe2449453363Fff7339083eb3dC1673f43ab7b678)
- [View Sample Tip Jar](https://sepolia.basescan.org/address/0xBF8978243103904B0856678d936DBeD69aeBDC77)
- [Get Test ETH](https://www.coinbase.com/faucets/base-ethereum-goerli-faucet)
- [Reown Project ID](https://cloud.reown.com/)
- [Base Documentation](https://docs.base.org/)
