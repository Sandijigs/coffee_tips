/**
 * Standalone deployment script for a single CoffeeTips contract
 * Use this when you want to deploy a tip jar for a specific creator without the factory
 *
 * Usage:
 * CREATOR_ADDRESS=0x... npx hardhat run scripts/deploy-standalone.js --network baseSepolia
 */

const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  // Get creator address from environment variable or use deployer
  const creatorAddress = process.env.CREATOR_ADDRESS || deployer.address;

  // Validate address
  if (!hre.ethers.isAddress(creatorAddress)) {
    throw new Error("Invalid creator address. Please provide a valid Ethereum address.");
  }

  console.log("====================================");
  console.log("CoffeeTips Standalone Deployment");
  console.log("====================================");
  console.log("Network:", hre.network.name);
  console.log("Deployer address:", deployer.address);
  console.log("Creator address:", creatorAddress);
  console.log("Account balance:", hre.ethers.formatEther(await hre.ethers.provider.getBalance(deployer.address)), "ETH");
  console.log("====================================\n");

  // Deploy CoffeeTips contract
  console.log("Deploying CoffeeTips contract...");
  const CoffeeTips = await hre.ethers.getContractFactory("CoffeeTips");
  const coffeeTips = await CoffeeTips.deploy(creatorAddress);
  await coffeeTips.waitForDeployment();
  const contractAddress = await coffeeTips.getAddress();

  console.log("✅ CoffeeTips contract deployed to:", contractAddress);

  // Verify contract configuration
  const owner = await coffeeTips.owner();
  const balance = await coffeeTips.getCreatorBalance();
  const totalTips = await coffeeTips.getTotalTips();

  console.log("\nContract Configuration:");
  console.log("- Owner (Creator):", owner);
  console.log("- Current Balance:", hre.ethers.formatEther(balance), "ETH");
  console.log("- Total Tips:", totalTips.toString());
  console.log("- Min Tip Amount:", hre.ethers.formatEther(await coffeeTips.MIN_TIP_AMOUNT()), "ETH");

  console.log("\n====================================");
  console.log("Deployment Summary");
  console.log("====================================");
  console.log("Network:", hre.network.name);
  console.log("Contract Address:", contractAddress);
  console.log("Creator Address:", creatorAddress);
  console.log("====================================");

  // Wait for block confirmations on testnets/mainnet
  if (hre.network.name !== "hardhat" && hre.network.name !== "localhost") {
    console.log("\nWaiting for block confirmations...");
    await coffeeTips.deploymentTransaction().wait(5);

    console.log("\n====================================");
    console.log("Verification Command");
    console.log("====================================");
    console.log(`npx hardhat verify --network ${hre.network.name} ${contractAddress} "${creatorAddress}"`);
    console.log("====================================");
  }

  console.log("\n====================================");
  console.log("Next Steps");
  console.log("====================================");
  console.log("1. Share the contract address with supporters:");
  console.log("   ", contractAddress);
  console.log("\n2. Send a test tip:");
  console.log(`   cast send ${contractAddress} "sendTip(string)" "Thanks for the great content!" --value 0.001ether --rpc-url <RPC_URL> --private-key <PRIVATE_KEY>`);
  console.log("\n3. Check tips:");
  console.log(`   cast call ${contractAddress} "getTotalTips()" --rpc-url <RPC_URL>`);
  console.log("\n4. Withdraw balance (creator only):");
  console.log(`   cast send ${contractAddress} "withdrawBalance()" --rpc-url <RPC_URL> --private-key <CREATOR_PRIVATE_KEY>`);
  console.log("====================================");

  return {
    contractAddress,
    creatorAddress,
  };
}

// Execute deployment
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
