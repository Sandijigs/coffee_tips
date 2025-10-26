# ☕ CoffeeTips Frontend

A modern React + TypeScript frontend for the CoffeeTips onchain tipping platform on Base network.

## 🚀 Features

- **Web3 Integration**: Connect wallets using Reown AppKit (WalletConnect)
- **Send Tips**: Easy-to-use interface for sending ETH tips with messages
- **Creator Dashboard**: Track earnings, view statistics, and manage withdrawals
- **Real-time Updates**: Auto-refreshing data with React Query
- **Responsive Design**: Beautiful UI with Tailwind CSS and custom coffee theme
- **Type-Safe**: Full TypeScript support

## 📦 Tech Stack

- **Framework**: React 18 + TypeScript
- **Styling**: Tailwind CSS with custom coffee-themed colors
- **Web3**: Reown AppKit + ethers.js v6
- **State Management**: TanStack Query + Zustand
- **Routing**: React Router v6
- **Notifications**: React Hot Toast

## 🛠️ Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and add your Reown Project ID:

```env
VITE_REOWN_PROJECT_ID=your_project_id_here
```

**Get a Project ID**: Visit https://cloud.reown.com/ and create a free account.

### 3. Start Development Server

```bash
npm run dev
```

The app will open at `http://localhost:3000`

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   ├── WalletConnect.tsx
│   ├── TipForm.tsx
│   ├── TipsDisplay.tsx
│   └── CreatorDashboard.tsx
├── hooks/              # Custom React hooks
│   ├── useContractRead.ts
│   └── useContractWrite.ts
├── services/           # Business logic
│   └── contractService.ts
├── types/              # TypeScript types
│   └── contract.ts
├── config/             # Configuration
│   ├── contracts.ts
│   └── appkitConfig.ts
├── pages/              # Page components
│   ├── TipperPage.tsx
│   └── CreatorPage.tsx
├── store/              # Zustand stores
│   └── uiStore.ts
└── App.tsx             # Main app component
```

## 🎨 Features

### For Tippers (Supporters)

- Connect wallet with any Web3 provider
- Send tips with custom messages (max 280 chars)
- View recent tips and statistics
- Quick amount buttons (0.001, 0.005, 0.01, 0.05 ETH)
- View leaderboard of top supporters

### For Creators

- Create your own tip jar contract
- Real-time balance tracking
- Withdraw accumulated tips
- View comprehensive statistics:
  - Total tips received
  - Average tip amount
  - Unique supporters
  - All-time earnings
- Top supporters leaderboard
- Share tip jar link

## 🔧 Available Scripts

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run preview          # Preview production build

# Code Quality
npm run lint             # Run ESLint
npm run type-check       # TypeScript type checking
```

## 🌐 Contract Integration

The frontend connects to the deployed CoffeeTips smart contracts on Base Sepolia.

### Deployed Contracts (Base Sepolia Testnet) ✅

#### CoffeeTipsFactory Contract
- **Address**: `0xe2449453363Fff7339083eb3dC1673f43ab7b678`
- **Status**: ✅ Verified on BaseScan
- **Explorer**: [View Contract](https://sepolia.basescan.org/address/0xe2449453363Fff7339083eb3dC1673f43ab7b678)
- **Purpose**: Deploy new tip jar contracts for creators

#### Sample CoffeeTips (Tip Jar) Contract
- **Address**: `0xBF8978243103904B0856678d936DBeD69aeBDC77`
- **Owner**: `0xDf666C902386E1E57755f161a665A0ad04c4ee19`
- **Status**: ✅ Verified on BaseScan
- **Explorer**: [View Contract](https://sepolia.basescan.org/address/0xBF8978243103904B0856678d936DBeD69aeBDC77)
- **Purpose**: Sample tip jar for testing

### Network Information

- **Network**: Base Sepolia Testnet
- **Chain ID**: 84532
- **RPC URL**: https://sepolia.base.org
- **Block Explorer**: https://sepolia.basescan.org
- **Faucet**: [Get Test ETH](https://www.coinbase.com/faucets/base-ethereum-goerli-faucet)

### Contract Configuration

All contract addresses and ABIs are defined in `src/config/contracts.ts`. Update these when deploying to Base Mainnet.

## 🎯 Usage

### Send a Tip

1. Navigate to "Send Tip" page
2. Connect your wallet
3. Enter tip amount (minimum 0.001 ETH)
4. Add an optional message
5. Click "Send Tip"
6. Approve the transaction in your wallet

### Access Creator Dashboard

1. Navigate to "Creator Dashboard"
2. Connect with your creator wallet
3. View statistics and earnings
4. Withdraw accumulated tips
5. Share your tip jar address

### Create a Tip Jar

1. Go to Creator Dashboard
2. Click "Create Tip Jar"
3. Approve the transaction
4. Your tip jar address will be displayed
5. Share it with your supporters!

## 🔐 Security

- All contract interactions are client-side
- Private keys never leave your wallet
- Smart contracts are verified on BaseScan
- Uses secure Web3 connection via Reown AppKit

## 🎨 Customization

### Theme Colors

The app uses a custom coffee-themed color palette defined in `tailwind.config.js`:

- `coffee`: Brown tones for primary elements
- `cream`: Light beige tones for backgrounds

### Contract Addresses

Update contract addresses in `src/config/contracts.ts` when deploying to mainnet.

## 📱 Responsive Design

The app is fully responsive and works on:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (< 768px)

## 🐛 Troubleshooting

### Wallet Not Connecting

- Make sure you're on the Base Sepolia network
- Check that your wallet extension is installed and unlocked
- Try refreshing the page

### Transactions Failing

- Ensure you have enough ETH for gas fees
- Check you're on the correct network (Base Sepolia)
- Verify the tip amount is >= 0.001 ETH

### Data Not Loading

- Check your internet connection
- Ensure the contract addresses are correct
- Try refreshing the page

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The build output will be in the `dist` directory.

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod
```

### Environment Variables

Make sure to set these in your deployment platform:

```
VITE_REOWN_PROJECT_ID=your_project_id
```

## 📄 License

MIT

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues or questions:
- Open an issue on GitHub
- Check the smart contract documentation
- Visit Base Discord

---

**Built with ❤️ on Base**

☕ Support this project: `0xBF8978243103904B0856678d936DBeD69aeBDC77`
