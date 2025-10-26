const { expect } = require("chai");
const { ethers } = require("hardhat");
const { loadFixture } = require("@nomicfoundation/hardhat-network-helpers");

describe("CoffeeTipsFactory", function () {
  async function deployFactoryFixture() {
    const [owner, creator1, creator2, creator3, tipper] = await ethers.getSigners();

    const CoffeeTipsFactory = await ethers.getContractFactory("CoffeeTipsFactory");
    const factory = await CoffeeTipsFactory.deploy();

    return { factory, owner, creator1, creator2, creator3, tipper };
  }

  describe("Deployment", function () {
    it("Should deploy successfully", async function () {
      const { factory } = await loadFixture(deployFactoryFixture);
      expect(await factory.getAddress()).to.be.properAddress;
    });

    it("Should have zero tip jars initially", async function () {
      const { factory } = await loadFixture(deployFactoryFixture);
      expect(await factory.getTotalTipJars()).to.equal(0);
    });
  });

  describe("Creating Tip Jars", function () {
    it("Should create a tip jar for the caller", async function () {
      const { factory, creator1 } = await loadFixture(deployFactoryFixture);

      const tx = await factory.connect(creator1).createTipJar();
      const receipt = await tx.wait();

      // Check event emission
      const event = receipt.logs.find(
        (log) => log.fragment && log.fragment.name === "TipJarCreated"
      );
      expect(event).to.not.be.undefined;
      expect(event.args.creator).to.equal(creator1.address);

      const tipJarAddress = await factory.getTipJar(creator1.address);
      expect(tipJarAddress).to.not.equal(ethers.ZeroAddress);
      expect(await factory.isTipJar(tipJarAddress)).to.be.true;
    });

    it("Should emit TipJarCreated event", async function () {
      const { factory, creator1 } = await loadFixture(deployFactoryFixture);

      await expect(factory.connect(creator1).createTipJar())
        .to.emit(factory, "TipJarCreated");
    });

    it("Should create tip jar with correct owner", async function () {
      const { factory, creator1 } = await loadFixture(deployFactoryFixture);

      await factory.connect(creator1).createTipJar();
      const tipJarAddress = await factory.getTipJar(creator1.address);

      const CoffeeTips = await ethers.getContractFactory("CoffeeTips");
      const tipJar = CoffeeTips.attach(tipJarAddress);

      expect(await tipJar.owner()).to.equal(creator1.address);
    });

    it("Should prevent duplicate tip jars for the same creator", async function () {
      const { factory, creator1 } = await loadFixture(deployFactoryFixture);

      await factory.connect(creator1).createTipJar();

      await expect(
        factory.connect(creator1).createTipJar()
      ).to.be.revertedWithCustomError(factory, "TipJarAlreadyExists");
    });

    it("Should create multiple tip jars for different creators", async function () {
      const { factory, creator1, creator2, creator3 } = await loadFixture(deployFactoryFixture);

      await factory.connect(creator1).createTipJar();
      await factory.connect(creator2).createTipJar();
      await factory.connect(creator3).createTipJar();

      expect(await factory.getTotalTipJars()).to.equal(3);

      const tipJar1 = await factory.getTipJar(creator1.address);
      const tipJar2 = await factory.getTipJar(creator2.address);
      const tipJar3 = await factory.getTipJar(creator3.address);

      expect(tipJar1).to.not.equal(tipJar2);
      expect(tipJar2).to.not.equal(tipJar3);
      expect(tipJar1).to.not.equal(tipJar3);
    });

    it("Should track tip jar in allTipJars array", async function () {
      const { factory, creator1 } = await loadFixture(deployFactoryFixture);

      await factory.connect(creator1).createTipJar();
      const tipJarAddress = await factory.getTipJar(creator1.address);

      expect(await factory.allTipJars(0)).to.equal(tipJarAddress);
    });
  });

  describe("Creating Tip Jars For Others", function () {
    it("Should create a tip jar for a specified creator", async function () {
      const { factory, owner, creator1 } = await loadFixture(deployFactoryFixture);

      await factory.connect(owner).createTipJarFor(creator1.address);

      const tipJarAddress = await factory.getTipJar(creator1.address);
      expect(tipJarAddress).to.not.equal(ethers.ZeroAddress);

      const CoffeeTips = await ethers.getContractFactory("CoffeeTips");
      const tipJar = CoffeeTips.attach(tipJarAddress);
      expect(await tipJar.owner()).to.equal(creator1.address);
    });

    it("Should emit TipJarCreated event with correct creator", async function () {
      const { factory, owner, creator1 } = await loadFixture(deployFactoryFixture);

      await expect(factory.connect(owner).createTipJarFor(creator1.address))
        .to.emit(factory, "TipJarCreated");

      // Verify the tip jar was created for the correct creator
      const tipJarAddress = await factory.getTipJar(creator1.address);
      expect(tipJarAddress).to.not.equal(ethers.ZeroAddress);
    });

    it("Should revert if creator address is zero", async function () {
      const { factory, owner } = await loadFixture(deployFactoryFixture);

      await expect(
        factory.connect(owner).createTipJarFor(ethers.ZeroAddress)
      ).to.be.revertedWithCustomError(factory, "InvalidCreator");
    });

    it("Should prevent duplicate tip jars when creating for others", async function () {
      const { factory, owner, creator1 } = await loadFixture(deployFactoryFixture);

      await factory.connect(owner).createTipJarFor(creator1.address);

      await expect(
        factory.connect(owner).createTipJarFor(creator1.address)
      ).to.be.revertedWithCustomError(factory, "TipJarAlreadyExists");
    });

    it("Should allow anyone to create tip jar for others", async function () {
      const { factory, creator1, creator2 } = await loadFixture(deployFactoryFixture);

      await factory.connect(creator1).createTipJarFor(creator2.address);

      const tipJarAddress = await factory.getTipJar(creator2.address);
      expect(tipJarAddress).to.not.equal(ethers.ZeroAddress);
    });
  });

  describe("View Functions", function () {
    it("Should return zero address for non-existent tip jar", async function () {
      const { factory, creator1 } = await loadFixture(deployFactoryFixture);

      expect(await factory.getTipJar(creator1.address)).to.equal(ethers.ZeroAddress);
    });

    it("Should return correct total tip jars count", async function () {
      const { factory, creator1, creator2 } = await loadFixture(deployFactoryFixture);

      expect(await factory.getTotalTipJars()).to.equal(0);

      await factory.connect(creator1).createTipJar();
      expect(await factory.getTotalTipJars()).to.equal(1);

      await factory.connect(creator2).createTipJar();
      expect(await factory.getTotalTipJars()).to.equal(2);
    });

    it("Should check if creator has tip jar", async function () {
      const { factory, creator1, creator2 } = await loadFixture(deployFactoryFixture);

      expect(await factory.hasTipJar(creator1.address)).to.be.false;

      await factory.connect(creator1).createTipJar();

      expect(await factory.hasTipJar(creator1.address)).to.be.true;
      expect(await factory.hasTipJar(creator2.address)).to.be.false;
    });

    it("Should return paginated tip jars", async function () {
      const { factory, creator1, creator2, creator3 } = await loadFixture(deployFactoryFixture);

      await factory.connect(creator1).createTipJar();
      await factory.connect(creator2).createTipJar();
      await factory.connect(creator3).createTipJar();

      const tipJars = await factory.getTipJars(0, 2);
      expect(tipJars.length).to.equal(2);

      const allTipJars = await factory.getTipJars(0, 3);
      expect(allTipJars.length).to.equal(3);
    });

    it("Should revert on invalid pagination", async function () {
      const { factory, creator1 } = await loadFixture(deployFactoryFixture);

      await factory.connect(creator1).createTipJar();

      await expect(factory.getTipJars(0, 10)).to.be.reverted;
      await expect(factory.getTipJars(2, 1)).to.be.reverted;
    });
  });

  describe("Integration Tests", function () {
    it("Should allow tipping to factory-created tip jar", async function () {
      const { factory, creator1, tipper } = await loadFixture(deployFactoryFixture);

      await factory.connect(creator1).createTipJar();
      const tipJarAddress = await factory.getTipJar(creator1.address);

      const CoffeeTips = await ethers.getContractFactory("CoffeeTips");
      const tipJar = CoffeeTips.attach(tipJarAddress);

      const tipAmount = ethers.parseEther("0.001");
      await tipJar.connect(tipper).sendTip("Great content!", { value: tipAmount });

      expect(await tipJar.getTotalTips()).to.equal(1);
      expect(await tipJar.getCreatorBalance()).to.equal(tipAmount);
    });

    it("Should allow creator to withdraw from factory-created tip jar", async function () {
      const { factory, creator1, tipper } = await loadFixture(deployFactoryFixture);

      await factory.connect(creator1).createTipJar();
      const tipJarAddress = await factory.getTipJar(creator1.address);

      const CoffeeTips = await ethers.getContractFactory("CoffeeTips");
      const tipJar = CoffeeTips.attach(tipJarAddress);

      const tipAmount = ethers.parseEther("0.001");
      await tipJar.connect(tipper).sendTip("Tip", { value: tipAmount });

      const initialBalance = await ethers.provider.getBalance(creator1.address);
      const tx = await tipJar.connect(creator1).withdrawBalance();
      const receipt = await tx.wait();
      const gasUsed = receipt.gasUsed * receipt.gasPrice;

      const finalBalance = await ethers.provider.getBalance(creator1.address);

      expect(await tipJar.getCreatorBalance()).to.equal(0);
      expect(finalBalance).to.equal(initialBalance + tipAmount - gasUsed);
    });

    it("Should verify tip jar is marked correctly", async function () {
      const { factory, creator1 } = await loadFixture(deployFactoryFixture);

      await factory.connect(creator1).createTipJar();
      const tipJarAddress = await factory.getTipJar(creator1.address);

      expect(await factory.isTipJar(tipJarAddress)).to.be.true;
      expect(await factory.isTipJar(creator1.address)).to.be.false;
    });
  });

  describe("Edge Cases", function () {
    it("Should handle getTipJars with zero tip jars", async function () {
      const { factory } = await loadFixture(deployFactoryFixture);

      await expect(factory.getTipJars(0, 0)).to.be.reverted;
    });

    it("Should handle multiple operations correctly", async function () {
      const { factory, creator1, creator2, tipper } = await loadFixture(deployFactoryFixture);

      // Create tip jars
      await factory.connect(creator1).createTipJar();
      await factory.connect(creator2).createTipJar();

      // Verify both exist
      expect(await factory.hasTipJar(creator1.address)).to.be.true;
      expect(await factory.hasTipJar(creator2.address)).to.be.true;

      // Get addresses
      const tipJar1 = await factory.getTipJar(creator1.address);
      const tipJar2 = await factory.getTipJar(creator2.address);

      // Verify they're different
      expect(tipJar1).to.not.equal(tipJar2);

      // Verify total count
      expect(await factory.getTotalTipJars()).to.equal(2);

      // Interact with both
      const CoffeeTips = await ethers.getContractFactory("CoffeeTips");
      const jar1 = CoffeeTips.attach(tipJar1);
      const jar2 = CoffeeTips.attach(tipJar2);

      await jar1.connect(tipper).sendTip("To creator1", { value: ethers.parseEther("0.001") });
      await jar2.connect(tipper).sendTip("To creator2", { value: ethers.parseEther("0.002") });

      expect(await jar1.getTotalTips()).to.equal(1);
      expect(await jar2.getTotalTips()).to.equal(1);
      expect(await jar1.getCreatorBalance()).to.equal(ethers.parseEther("0.001"));
      expect(await jar2.getCreatorBalance()).to.equal(ethers.parseEther("0.002"));
    });
  });
});
