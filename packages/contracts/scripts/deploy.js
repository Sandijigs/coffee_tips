/**
 * Deployment script for CoffeeTips contracts on Base network
 *
 * Usage:
 * - Deploy to local network: npx hardhat run scripts/deploy.js
 * - Deploy to Base Sepolia: npx hardhat run scripts/deploy.js --network baseSepolia
 * - Deploy to Base Mainnet: npx hardhat run scripts/deploy.js --network base
 */

const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("====================================");
  console.log("CoffeeTips Deployment Script");
  console.log("====================================");
  console.log("Network:", hre.network.name);
  console.log("Deployer address:", deployer.address);
  console.log("Account balance:", hre.ethers.formatEther(await hre.ethers.provider.getBalance(deployer.address)), "ETH");
  console.log("====================================\n");

  // Deploy CoffeeTipsFactory
  console.log("Deploying CoffeeTipsFactory...");
  const CoffeeTipsFactory = await hre.ethers.getContractFactory("CoffeeTipsFactory");
  const factory = await CoffeeTipsFactory.deploy();
  await factory.waitForDeployment();
  const factoryAddress = await factory.getAddress();

  console.log("✅ CoffeeTipsFactory deployed to:", factoryAddress);

  // Optional: Deploy a sample CoffeeTips contract directly (for testing)
  console.log("\nDeploying sample CoffeeTips contract...");
  const CoffeeTips = await hre.ethers.getContractFactory("CoffeeTips");
  const coffeeTips = await CoffeeTips.deploy(deployer.address);
  await coffeeTips.waitForDeployment();
  const coffeeTipsAddress = await coffeeTips.getAddress();

  console.log("✅ Sample CoffeeTips contract deployed to:", coffeeTipsAddress);
  console.log("   Creator address:", deployer.address);

  // Create a tip jar using the factory
  console.log("\nCreating tip jar via factory for deployer...");
  const tx = await factory.createTipJar();
  const receipt = await tx.wait();

  // Get the created tip jar address from the event
  const createdTipJar = await factory.getTipJar(deployer.address);
  console.log("✅ Tip jar created via factory:", createdTipJar);

  console.log("\n====================================");
  console.log("Deployment Summary");
  console.log("====================================");
  console.log("Network:", hre.network.name);
  console.log("Factory Contract:", factoryAddress);
  console.log("Sample TipJar:", coffeeTipsAddress);
  console.log("Factory-created TipJar:", createdTipJar);
  console.log("====================================");

  // Wait for block confirmations on testnets/mainnet
  if (hre.network.name !== "hardhat" && hre.network.name !== "localhost") {
    console.log("\nWaiting for block confirmations...");
    await factory.deploymentTransaction().wait(5);

    console.log("\n====================================");
    console.log("Verification Commands");
    console.log("====================================");
    console.log("Verify Factory:");
    console.log(`npx hardhat verify --network ${hre.network.name} ${factoryAddress}`);
    console.log("\nVerify Sample CoffeeTips:");
    console.log(`npx hardhat verify --network ${hre.network.name} ${coffeeTipsAddress} "${deployer.address}"`);
    console.log("====================================");
  }

  return {
    factory: factoryAddress,
    sampleTipJar: coffeeTipsAddress,
    factoryCreatedTipJar: createdTipJar,
  };
}

// Execute deployment
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
