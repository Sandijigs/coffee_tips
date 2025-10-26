/**
 * Interactive script for testing deployed CoffeeTips contracts
 *
 * Usage:
 * CONTRACT_ADDRESS=0x... npx hardhat run scripts/interact.js --network baseSepolia
 */

const hre = require("hardhat");

async function main() {
  const contractAddress = process.env.CONTRACT_ADDRESS;

  if (!contractAddress) {
    console.error("❌ Please provide CONTRACT_ADDRESS environment variable");
    console.log("Example: CONTRACT_ADDRESS=0x... npx hardhat run scripts/interact.js --network baseSepolia");
    process.exit(1);
  }

  const [signer] = await hre.ethers.getSigners();

  console.log("====================================");
  console.log("CoffeeTips Contract Interaction");
  console.log("====================================");
  console.log("Network:", hre.network.name);
  console.log("Contract:", contractAddress);
  console.log("Signer:", signer.address);
  console.log("====================================\n");

  // Get contract instance
  const CoffeeTips = await hre.ethers.getContractFactory("CoffeeTips");
  const coffeeTips = CoffeeTips.attach(contractAddress);

  try {
    // Get contract info
    console.log("📊 Contract Information:");
    console.log("------------------------");

    const owner = await coffeeTips.owner();
    console.log("Owner:", owner);

    const balance = await coffeeTips.getCreatorBalance();
    console.log("Creator Balance:", hre.ethers.formatEther(balance), "ETH");

    const totalTips = await coffeeTips.getTotalTips();
    console.log("Total Tips:", totalTips.toString());

    const currentSeason = await coffeeTips.currentSeason();
    console.log("Current Season:", currentSeason.toString());

    const beneficiary = await coffeeTips.beneficiary();
    console.log("Beneficiary:", beneficiary === hre.ethers.ZeroAddress ? "Not set" : beneficiary);

    // Get statistics
    console.log("\n📈 Statistics:");
    console.log("------------------------");

    const [totalAmount, averageTip, tipCount, uniqueTipperCount] = await coffeeTips.getTipStats();
    console.log("Total Amount:", hre.ethers.formatEther(totalAmount), "ETH");
    console.log("Average Tip:", hre.ethers.formatEther(averageTip), "ETH");
    console.log("Tip Count:", tipCount.toString());
    console.log("Unique Tippers:", uniqueTipperCount.toString());

    // Get recent tips
    if (totalTips > 0n) {
      console.log("\n💬 Recent Tips:");
      console.log("------------------------");

      const recentCount = totalTips > 5n ? 5n : totalTips;
      const recentTips = await coffeeTips.getRecentTips(recentCount);

      recentTips.forEach((tip, index) => {
        console.log(`\nTip #${index + 1}:`);
        console.log("  From:", tip.tipper);
        console.log("  Amount:", hre.ethers.formatEther(tip.amount), "ETH");
        console.log("  Message:", tip.message || "(no message)");
        console.log("  Timestamp:", new Date(Number(tip.timestamp) * 1000).toLocaleString());
        console.log("  Season:", tip.season.toString());
      });

      // Get top tippers
      if (uniqueTipperCount > 0n) {
        console.log("\n🏆 Top Tippers:");
        console.log("------------------------");

        const leaderboardCount = uniqueTipperCount > 5n ? 5n : uniqueTipperCount;
        const [topTippers, amounts] = await coffeeTips.getTopTippers(leaderboardCount);

        topTippers.forEach((tipper, index) => {
          console.log(`${index + 1}. ${tipper}: ${hre.ethers.formatEther(amounts[index])} ETH`);
        });
      }

      // Get season stats
      console.log("\n📅 Current Season Stats:");
      console.log("------------------------");

      const [seasonTips, seasonTotal] = await coffeeTips.getCurrentSeasonStats();
      console.log("Tips in current season:", seasonTips.length);
      console.log("Total amount:", hre.ethers.formatEther(seasonTotal), "ETH");
    }

    // Interactive menu
    console.log("\n====================================");
    console.log("Available Actions:");
    console.log("====================================");
    console.log("To interact with this contract, use:");
    console.log("\n1. Send a tip:");
    console.log(`   cast send ${contractAddress} "sendTip(string)" "Your message" --value 0.001ether --rpc-url <RPC_URL> --private-key <KEY>`);

    console.log("\n2. Withdraw balance (owner only):");
    console.log(`   cast send ${contractAddress} "withdrawBalance()" --rpc-url <RPC_URL> --private-key <OWNER_KEY>`);

    console.log("\n3. Start new season (owner only):");
    console.log(`   cast send ${contractAddress} "startNewSeason()" --rpc-url <RPC_URL> --private-key <OWNER_KEY>`);

    console.log("\n4. Set beneficiary (owner only):");
    console.log(`   cast send ${contractAddress} "setBeneficiary(address)" <ADDRESS> --rpc-url <RPC_URL> --private-key <OWNER_KEY>`);

    console.log("\n====================================");

  } catch (error) {
    console.error("❌ Error interacting with contract:", error.message);

    if (error.message.includes("invalid address")) {
      console.log("\n💡 Make sure the contract address is valid and deployed on this network");
    } else if (error.message.includes("network")) {
      console.log("\n💡 Check your RPC URL and network configuration");
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
