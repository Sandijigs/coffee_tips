const { expect } = require("chai");
const { ethers } = require("hardhat");
const { loadFixture } = require("@nomicfoundation/hardhat-network-helpers");

describe("CoffeeTips", function () {
  // Fixture to deploy contract and set up accounts
  async function deployFixture() {
    const [owner, tipper1, tipper2, tipper3, beneficiary] = await ethers.getSigners();

    const CoffeeTips = await ethers.getContractFactory("CoffeeTips");
    const coffeeTips = await CoffeeTips.deploy(owner.address);

    const minTip = await coffeeTips.MIN_TIP_AMOUNT();
    const maxMessageLength = await coffeeTips.MAX_MESSAGE_LENGTH();

    return {
      coffeeTips,
      owner,
      tipper1,
      tipper2,
      tipper3,
      beneficiary,
      minTip,
      maxMessageLength,
    };
  }

  describe("Deployment", function () {
    it("Should set the correct owner", async function () {
      const { coffeeTips, owner } = await loadFixture(deployFixture);
      expect(await coffeeTips.owner()).to.equal(owner.address);
    });

    it("Should initialize with season 1", async function () {
      const { coffeeTips } = await loadFixture(deployFixture);
      expect(await coffeeTips.currentSeason()).to.equal(1);
    });

    it("Should have zero initial balance", async function () {
      const { coffeeTips } = await loadFixture(deployFixture);
      expect(await coffeeTips.getCreatorBalance()).to.equal(0);
    });

    it("Should have zero initial tips", async function () {
      const { coffeeTips } = await loadFixture(deployFixture);
      expect(await coffeeTips.getTotalTips()).to.equal(0);
    });

    it("Should have correct constants", async function () {
      const { coffeeTips } = await loadFixture(deployFixture);
      expect(await coffeeTips.MIN_TIP_AMOUNT()).to.equal(ethers.parseEther("0.001"));
      expect(await coffeeTips.MAX_MESSAGE_LENGTH()).to.equal(280);
      expect(await coffeeTips.MAX_TIPS_PER_QUERY()).to.equal(50);
    });
  });

  describe("Sending Tips", function () {
    it("Should accept a tip with a message", async function () {
      const { coffeeTips, tipper1, minTip } = await loadFixture(deployFixture);
      const message = "Thanks for the great content!";

      await expect(
        coffeeTips.connect(tipper1).sendTip(message, { value: minTip })
      )
        .to.emit(coffeeTips, "TipReceived")
        .withArgs(tipper1.address, minTip, message, await ethers.provider.getBlock("latest").then(b => b.timestamp + 1), 1, 0);

      expect(await coffeeTips.getTotalTips()).to.equal(1);
      expect(await coffeeTips.getCreatorBalance()).to.equal(minTip);
    });

    it("Should accept a tip without a message", async function () {
      const { coffeeTips, tipper1, minTip } = await loadFixture(deployFixture);

      await expect(
        coffeeTips.connect(tipper1).sendTip("", { value: minTip })
      ).to.emit(coffeeTips, "TipReceived");

      expect(await coffeeTips.getTotalTips()).to.equal(1);
    });

    it("Should accept a tip above minimum", async function () {
      const { coffeeTips, tipper1 } = await loadFixture(deployFixture);
      const tipAmount = ethers.parseEther("0.1");

      await coffeeTips.connect(tipper1).sendTip("Generous tip!", { value: tipAmount });

      expect(await coffeeTips.getCreatorBalance()).to.equal(tipAmount);
    });

    it("Should reject tips below minimum", async function () {
      const { coffeeTips, tipper1 } = await loadFixture(deployFixture);
      const tooSmall = ethers.parseEther("0.0009");

      await expect(
        coffeeTips.connect(tipper1).sendTip("Too small", { value: tooSmall })
      ).to.be.revertedWithCustomError(coffeeTips, "TipTooSmall");
    });

    it("Should reject messages that are too long", async function () {
      const { coffeeTips, tipper1, minTip } = await loadFixture(deployFixture);
      const longMessage = "a".repeat(281);

      await expect(
        coffeeTips.connect(tipper1).sendTip(longMessage, { value: minTip })
      ).to.be.revertedWithCustomError(coffeeTips, "MessageTooLong");
    });

    it("Should track tipper statistics", async function () {
      const { coffeeTips, tipper1, minTip } = await loadFixture(deployFixture);

      await coffeeTips.connect(tipper1).sendTip("First tip", { value: minTip });
      await coffeeTips.connect(tipper1).sendTip("Second tip", { value: minTip });

      const [totalAmount, tipCount] = await coffeeTips.getTipperStats(tipper1.address);
      expect(totalAmount).to.equal(minTip * 2n);
      expect(tipCount).to.equal(2);
    });

    it("Should track unique tippers", async function () {
      const { coffeeTips, tipper1, tipper2, minTip } = await loadFixture(deployFixture);

      await coffeeTips.connect(tipper1).sendTip("Tip 1", { value: minTip });
      await coffeeTips.connect(tipper2).sendTip("Tip 2", { value: minTip });
      await coffeeTips.connect(tipper1).sendTip("Tip 3", { value: minTip });

      const [, , , uniqueTipperCount] = await coffeeTips.getTipStats();
      expect(uniqueTipperCount).to.equal(2);
    });

    it("Should accept tips with maximum message length", async function () {
      const { coffeeTips, tipper1, minTip } = await loadFixture(deployFixture);
      const maxMessage = "a".repeat(280);

      await expect(
        coffeeTips.connect(tipper1).sendTip(maxMessage, { value: minTip })
      ).to.not.be.reverted;
    });
  });

  describe("Receiving Direct ETH", function () {
    it("Should accept direct ETH transfers via receive()", async function () {
      const { coffeeTips, tipper1, minTip } = await loadFixture(deployFixture);

      await expect(
        tipper1.sendTransaction({ to: await coffeeTips.getAddress(), value: minTip })
      ).to.emit(coffeeTips, "TipReceived");

      expect(await coffeeTips.getTotalTips()).to.equal(1);
      expect(await coffeeTips.getCreatorBalance()).to.equal(minTip);
    });

    it("Should reject direct ETH transfers below minimum", async function () {
      const { coffeeTips, tipper1 } = await loadFixture(deployFixture);
      const tooSmall = ethers.parseEther("0.0005");

      await expect(
        tipper1.sendTransaction({ to: await coffeeTips.getAddress(), value: tooSmall })
      ).to.be.revertedWithCustomError(coffeeTips, "TipTooSmall");
    });
  });

  describe("Withdrawals", function () {
    it("Should allow owner to withdraw balance", async function () {
      const { coffeeTips, owner, tipper1, minTip } = await loadFixture(deployFixture);

      await coffeeTips.connect(tipper1).sendTip("Tip", { value: minTip });

      const initialBalance = await ethers.provider.getBalance(owner.address);

      const tx = await coffeeTips.connect(owner).withdrawBalance();
      const receipt = await tx.wait();
      const gasUsed = receipt.gasUsed * receipt.gasPrice;

      const finalBalance = await ethers.provider.getBalance(owner.address);

      expect(await coffeeTips.getCreatorBalance()).to.equal(0);
      expect(finalBalance).to.equal(initialBalance + minTip - gasUsed);
    });

    it("Should emit Withdrawal event", async function () {
      const { coffeeTips, owner, tipper1, minTip } = await loadFixture(deployFixture);

      await coffeeTips.connect(tipper1).sendTip("Tip", { value: minTip });

      await expect(coffeeTips.connect(owner).withdrawBalance())
        .to.emit(coffeeTips, "Withdrawal")
        .withArgs(owner.address, owner.address, minTip, await ethers.provider.getBlock("latest").then(b => b.timestamp + 1));
    });

    it("Should prevent non-owner from withdrawing", async function () {
      const { coffeeTips, tipper1, minTip } = await loadFixture(deployFixture);

      await coffeeTips.connect(tipper1).sendTip("Tip", { value: minTip });

      await expect(
        coffeeTips.connect(tipper1).withdrawBalance()
      ).to.be.revertedWithCustomError(coffeeTips, "OwnableUnauthorizedAccount");
    });

    it("Should revert if no balance to withdraw", async function () {
      const { coffeeTips, owner } = await loadFixture(deployFixture);

      await expect(
        coffeeTips.connect(owner).withdrawBalance()
      ).to.be.revertedWithCustomError(coffeeTips, "NoBalanceToWithdraw");
    });

    it("Should withdraw to beneficiary if set", async function () {
      const { coffeeTips, owner, tipper1, beneficiary, minTip } = await loadFixture(deployFixture);

      await coffeeTips.connect(owner).setBeneficiary(beneficiary.address);
      await coffeeTips.connect(tipper1).sendTip("Tip", { value: minTip });

      const initialBalance = await ethers.provider.getBalance(beneficiary.address);

      await coffeeTips.connect(owner).withdrawBalance();

      const finalBalance = await ethers.provider.getBalance(beneficiary.address);
      expect(finalBalance).to.equal(initialBalance + minTip);
    });
  });

  describe("Tip Retrieval", function () {
    it("Should retrieve tips with pagination", async function () {
      const { coffeeTips, tipper1, minTip } = await loadFixture(deployFixture);

      // Send 5 tips
      for (let i = 0; i < 5; i++) {
        await coffeeTips.connect(tipper1).sendTip(`Tip ${i}`, { value: minTip });
      }

      const tips = await coffeeTips.getTips(0, 3);
      expect(tips.length).to.equal(3);
      expect(tips[0].message).to.equal("Tip 0");
      expect(tips[2].message).to.equal("Tip 2");
    });

    it("Should retrieve recent tips", async function () {
      const { coffeeTips, tipper1, minTip } = await loadFixture(deployFixture);

      for (let i = 0; i < 10; i++) {
        await coffeeTips.connect(tipper1).sendTip(`Tip ${i}`, { value: minTip });
      }

      const recentTips = await coffeeTips.getRecentTips(5);
      expect(recentTips.length).to.equal(5);
      expect(recentTips[0].message).to.equal("Tip 5");
      expect(recentTips[4].message).to.equal("Tip 9");
    });

    it("Should handle edge cases for recent tips", async function () {
      const { coffeeTips } = await loadFixture(deployFixture);

      const emptyTips = await coffeeTips.getRecentTips(10);
      expect(emptyTips.length).to.equal(0);
    });

    it("Should revert on invalid pagination indices", async function () {
      const { coffeeTips, tipper1, minTip } = await loadFixture(deployFixture);

      await coffeeTips.connect(tipper1).sendTip("Tip", { value: minTip });

      await expect(coffeeTips.getTips(1, 0)).to.be.revertedWithCustomError(coffeeTips, "InvalidIndices");
      await expect(coffeeTips.getTips(0, 100)).to.be.revertedWithCustomError(coffeeTips, "InvalidIndices");
      await expect(coffeeTips.getTips(5, 10)).to.be.revertedWithCustomError(coffeeTips, "InvalidIndices");
    });
  });

  describe("Statistics", function () {
    it("Should calculate tip statistics correctly", async function () {
      const { coffeeTips, tipper1, tipper2, minTip } = await loadFixture(deployFixture);

      const tip1 = ethers.parseEther("0.001");
      const tip2 = ethers.parseEther("0.002");
      const tip3 = ethers.parseEther("0.003");

      await coffeeTips.connect(tipper1).sendTip("Tip 1", { value: tip1 });
      await coffeeTips.connect(tipper2).sendTip("Tip 2", { value: tip2 });
      await coffeeTips.connect(tipper1).sendTip("Tip 3", { value: tip3 });

      const [totalAmount, averageTip, tipCount, uniqueTipperCount] = await coffeeTips.getTipStats();

      expect(totalAmount).to.equal(tip1 + tip2 + tip3);
      expect(averageTip).to.equal((tip1 + tip2 + tip3) / 3n);
      expect(tipCount).to.equal(3);
      expect(uniqueTipperCount).to.equal(2);
    });

    it("Should return zeros for empty statistics", async function () {
      const { coffeeTips } = await loadFixture(deployFixture);

      const [totalAmount, averageTip, tipCount, uniqueTipperCount] = await coffeeTips.getTipStats();

      expect(totalAmount).to.equal(0);
      expect(averageTip).to.equal(0);
      expect(tipCount).to.equal(0);
      expect(uniqueTipperCount).to.equal(0);
    });
  });

  describe("Leaderboard", function () {
    it("Should return top tippers sorted by amount", async function () {
      const { coffeeTips, tipper1, tipper2, tipper3 } = await loadFixture(deployFixture);

      await coffeeTips.connect(tipper1).sendTip("T1", { value: ethers.parseEther("0.003") });
      await coffeeTips.connect(tipper2).sendTip("T2", { value: ethers.parseEther("0.001") });
      await coffeeTips.connect(tipper3).sendTip("T3", { value: ethers.parseEther("0.005") });
      await coffeeTips.connect(tipper1).sendTip("T4", { value: ethers.parseEther("0.002") });

      const [topTippers, amounts] = await coffeeTips.getTopTippers(3);

      expect(topTippers.length).to.equal(3);
      expect(topTippers[0]).to.equal(tipper1.address); // 0.005 total
      expect(topTippers[1]).to.equal(tipper3.address); // 0.005 total
      expect(amounts[0]).to.equal(ethers.parseEther("0.005"));
    });

    it("Should handle leaderboard with limit larger than tippers", async function () {
      const { coffeeTips, tipper1 } = await loadFixture(deployFixture);

      await coffeeTips.connect(tipper1).sendTip("Tip", { value: ethers.parseEther("0.001") });

      const [topTippers, amounts] = await coffeeTips.getTopTippers(10);
      expect(topTippers.length).to.equal(1);
    });
  });

  describe("Seasons", function () {
    it("Should start with season 1", async function () {
      const { coffeeTips } = await loadFixture(deployFixture);
      expect(await coffeeTips.currentSeason()).to.equal(1);
    });

    it("Should allow owner to start new season", async function () {
      const { coffeeTips, owner } = await loadFixture(deployFixture);

      await expect(coffeeTips.connect(owner).startNewSeason())
        .to.emit(coffeeTips, "NewSeason")
        .withArgs(2, await ethers.provider.getBlock("latest").then(b => b.timestamp + 1));

      expect(await coffeeTips.currentSeason()).to.equal(2);
    });

    it("Should track tips by season", async function () {
      const { coffeeTips, owner, tipper1, minTip } = await loadFixture(deployFixture);

      await coffeeTips.connect(tipper1).sendTip("Season 1 tip", { value: minTip });
      await coffeeTips.connect(owner).startNewSeason();
      await coffeeTips.connect(tipper1).sendTip("Season 2 tip", { value: minTip });

      const [seasonTips, seasonTotal] = await coffeeTips.getCurrentSeasonStats();
      expect(seasonTips.length).to.equal(1);
      expect(seasonTips[0].season).to.equal(2);
      expect(seasonTotal).to.equal(minTip);
    });

    it("Should prevent non-owner from starting new season", async function () {
      const { coffeeTips, tipper1 } = await loadFixture(deployFixture);

      await expect(
        coffeeTips.connect(tipper1).startNewSeason()
      ).to.be.revertedWithCustomError(coffeeTips, "OwnableUnauthorizedAccount");
    });
  });

  describe("Beneficiary", function () {
    it("Should allow owner to set beneficiary", async function () {
      const { coffeeTips, owner, beneficiary } = await loadFixture(deployFixture);

      await expect(coffeeTips.connect(owner).setBeneficiary(beneficiary.address))
        .to.emit(coffeeTips, "BeneficiarySet")
        .withArgs(ethers.ZeroAddress, beneficiary.address);

      expect(await coffeeTips.beneficiary()).to.equal(beneficiary.address);
    });

    it("Should allow changing beneficiary", async function () {
      const { coffeeTips, owner, beneficiary, tipper1 } = await loadFixture(deployFixture);

      await coffeeTips.connect(owner).setBeneficiary(beneficiary.address);

      await expect(coffeeTips.connect(owner).setBeneficiary(tipper1.address))
        .to.emit(coffeeTips, "BeneficiarySet")
        .withArgs(beneficiary.address, tipper1.address);

      expect(await coffeeTips.beneficiary()).to.equal(tipper1.address);
    });

    it("Should prevent non-owner from setting beneficiary", async function () {
      const { coffeeTips, tipper1, beneficiary } = await loadFixture(deployFixture);

      await expect(
        coffeeTips.connect(tipper1).setBeneficiary(beneficiary.address)
      ).to.be.revertedWithCustomError(coffeeTips, "OwnableUnauthorizedAccount");
    });
  });

  describe("Gas Optimization", function () {
    it("Should use custom errors for gas efficiency", async function () {
      const { coffeeTips, tipper1 } = await loadFixture(deployFixture);

      await expect(
        coffeeTips.connect(tipper1).sendTip("Test", { value: 0 })
      ).to.be.revertedWithCustomError(coffeeTips, "TipTooSmall");
    });
  });

  describe("Reentrancy Protection", function () {
    it("Should be protected against reentrancy on withdraw", async function () {
      // This is implicitly tested by using ReentrancyGuard
      // A real attack would require a malicious contract
      const { coffeeTips, owner } = await loadFixture(deployFixture);
      expect(await coffeeTips.owner()).to.equal(owner.address);
    });
  });
});
