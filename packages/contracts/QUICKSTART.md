# 🚀 Quick Start Guide

Get your CoffeeTips contract deployed in 5 minutes!

## ⚡ Super Fast Setup

### 1. Install Dependencies (30 seconds)

```bash
npm install
```

### 2. Configure Environment (1 minute)

```bash
# Copy example file
cp .env.example .env

# Edit .env and add:
# - Your private key (from MetaMask)
# - BaseScan API key (get from basescan.org)
```

### 3. Get Testnet ETH (1 minute)

Visit: https://www.coinbase.com/faucets/base-ethereum-goerli-faucet

### 4. Run Tests (1 minute)

```bash
npm test
```

Expected: ✅ 60+ tests passing

### 5. Deploy to Testnet (1 minute)

```bash
npm run deploy:base-sepolia
```

### 6. Verify Contract (30 seconds)

```bash
npx hardhat verify --network baseSepolia <YOUR_CONTRACT_ADDRESS>
```

## 🎉 Done!

You now have a deployed and verified tip jar contract!

## 📋 What You Got

- ✅ Factory contract deployed
- ✅ Sample tip jar created
- ✅ Contract verified on BaseScan
- ✅ Ready to accept tips!

## 🧪 Test Your Contract

### Send a Test Tip

```bash
# Using cast (Foundry)
cast send <TIP_JAR_ADDRESS> \
  "sendTip(string)" "Test tip! ☕" \
  --value 0.001ether \
  --rpc-url https://sepolia.base.org \
  --private-key $PRIVATE_KEY
```

### Check Your Balance

```bash
cast call <TIP_JAR_ADDRESS> \
  "getCreatorBalance()" \
  --rpc-url https://sepolia.base.org
```

### Withdraw Tips

```bash
cast send <TIP_JAR_ADDRESS> \
  "withdrawBalance()" \
  --rpc-url https://sepolia.base.org \
  --private-key $PRIVATE_KEY
```

## 🎯 Next Steps

1. **Create a Frontend**: Build a UI for tipping
2. **Integrate with Your Site**: Add tip buttons to your content
3. **Deploy to Mainnet**: Use `npm run deploy:base`
4. **Share Your Address**: Let supporters know where to tip!

## 💰 Deploy to Mainnet

When you're ready for production:

```bash
# 1. Get real ETH on Base Mainnet
# Bridge from Ethereum: https://bridge.base.org

# 2. Double-check your .env file
# Make sure PRIVATE_KEY and BASE_RPC_URL are set

# 3. Deploy!
npm run deploy:base

# 4. Verify on BaseScan
npx hardhat verify --network base <CONTRACT_ADDRESS>
```

## 🆘 Troubleshooting

### "Insufficient funds" error
- Make sure your wallet has ETH on Base Sepolia/Mainnet
- Use the faucet for testnet: https://www.coinbase.com/faucets/base-ethereum-goerli-faucet

### "Network not found" error
- Check your RPC URLs in `.env`
- Try using Alchemy or Infura RPC endpoints

### Tests failing
- Run `npm install` again
- Clear cache: `npm run clean && npm install`

### Verification failing
- Wait 30 seconds after deployment before verifying
- Make sure BASESCAN_API_KEY is correct in `.env`
- Check the constructor arguments match deployment

## 📚 Full Documentation

For detailed information, see [README.md](README.md)

## 🤝 Need Help?

- 📖 Read the full [README.md](README.md)
- 💬 Join our Discord: [Your Discord]
- 🐛 Report bugs: [GitHub Issues]
- 📧 Email: support@yourproject.com

---

Happy tipping! ☕
