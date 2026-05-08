const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  
  console.log("Deploying contracts with account:", deployer.address);
  console.log("Account balance:", (await deployer.provider.getBalance(deployer.address)).toString());
  
  // Deploy CAFR Token
  console.log("\n--- Deploying CAFR Token ---");
  const stakingWallet = deployer.address; // Replace with actual staking wallet
  const liquidityWallet = deployer.address; // Replace with actual liquidity wallet
  
  const CAFRToken = await ethers.getContractFactory("CAFRToken");
  const cafRToken = await CAFRToken.deploy(stakingWallet, liquidityWallet);
  await cafRToken.waitForDeployment();
  const tokenAddress = await cafRToken.getAddress();
  console.log("CAFR Token deployed to:", tokenAddress);
  
  // Deploy Staking Contract
  console.log("\n--- Deploying Staking Contract ---");
  const CAFRStaking = await ethers.getContractFactory("CAFRStaking");
  const staking = await CAFRStaking.deploy(tokenAddress);
  await staking.waitForDeployment();
  const stakingAddress = await staking.getAddress();
  console.log("CAFR Staking deployed to:", stakingAddress);
  
  // Deploy Microloan Contract
  console.log("\n--- Deploying Microloan Contract ---");
  // Need a stablecoin address for testnet (USDT on BSC testnet)
  const stableTokenAddress = "0x33705B4C1F9415B7CCE9B8B16dB5cFb99a6B4dA5"; // Placeholder
  const CAFRMikroloan = await ethers.getContractFactory("CAFRMikroloan");
  const mikroloan = await CAFRMikroloan.deploy(tokenAddress, stableTokenAddress);
  await mikroloan.waitForDeployment();
  const mikroloanAddress = await mikroloan.getAddress();
  console.log("CAFR Mikroloan deployed to:", mikroloanAddress);
  
  // Deploy Business NFT Contract
  console.log("\n--- Deploying Business NFT Contract ---");
  const baseURI = "https://api.connectafrica.io/nft/";
  const CAFRBusinessNFT = await ethers.getContractFactory("CAFRBusinessNFT");
  const businessNFT = await CAFRBusinessNFT.deploy(baseURI);
  await businessNFT.waitForDeployment();
  const nftAddress = await businessNFT.getAddress();
  console.log("CAFR Business NFT deployed to:", nftAddress);
  
  // Deploy DAO Contract
  console.log("\n--- Deploying DAO Contract ---");
  const CAFRDAO = await ethers.getContractFactory("CAFRDAO");
  const dao = await CAFRDAO.deploy(tokenAddress);
  await dao.waitForDeployment();
  const daoAddress = await dao.getAddress();
  console.log("CAFR DAO deployed to:", daoAddress);
  
  // Deploy Treasury Contract
  console.log("\n--- Deploying Treasury Contract ---");
  // Initial signers (replace with real multisig signers)
  const initialSigners = [
    deployer.address,
    deployer.address, // Replace with actual signer addresses
    deployer.address  // Replace with actual signer addresses
  ];
  const signerNames = ["Deployer", "Signer 2", "Signer 3"];
  
  const CAFRTreasury = await ethers.getContractFactory("CAFRTreasury");
  const treasury = await CAFRTreasury.deploy(initialSigners, signerNames);
  await treasury.waitForDeployment();
  const treasuryAddress = await treasury.getAddress();
  console.log("CAFR Treasury deployed to:", treasuryAddress);
  
  // Update token settings
  console.log("\n--- Configuring Token ---");
  // Exclude staking, mikroloan, and treasury from tax
  await cafRToken.setExcludedFromTax(stakingAddress, true);
  await cafRToken.setExcludedFromTax(mikroloanAddress, true);
  await cafRToken.setExcludedFromTax(treasuryAddress, true);
  
  console.log("\n=== Deployment Complete ===");
  console.log("CAFR Token:", tokenAddress);
  console.log("Staking:", stakingAddress);
  console.log("Mikroloan:", mikroloanAddress);
  console.log("Business NFT:", nftAddress);
  console.log("DAO:", daoAddress);
  console.log("Treasury:", treasuryAddress);
  
  // Save deployment addresses
  const fs = require("fs");
  const deployments = {
    network: (await ethers.provider.getNetwork()).chainId.toString(),
    timestamp: new Date().toISOString(),
    contracts: {
      CAFRToken: tokenAddress,
      CAFRStaking: stakingAddress,
      CAFRMikroloan: mikroloanAddress,
      CAFRBusinessNFT: nftAddress,
      CAFRDAO: daoAddress,
      CAFRTreasury: treasuryAddress
    }
  };
  
  fs.writeFileSync(
    "./deployments.json",
    JSON.stringify(deployments, null, 2)
  );
  console.log("\nDeployment addresses saved to deployments.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
