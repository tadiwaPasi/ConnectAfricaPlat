# Connect Africa Smart Contracts

## Overview
Smart contracts for the Connect Africa ecosystem built on Binance Smart Chain (BEP-20).

## Contracts

### 1. CAFRToken.sol
**BEP-20 Utility Token**
- 1 Trillion total supply
- 5% tax on transfers:
  - 1% Burn
  - 2% Staking Rewards
  - 2% Liquidity Pool
- Anti-whale protections (max tx size, max wallet holdings)
- Pausable and role-based access

### 2. CAFRStaking.sol
**Staking Contract**
- Multiple staking pools with different APYs and lock periods
- Pool types:
  - Flexible (5% APY)
  - 30-Day (10% APY)
  - 90-Day (15% APY)
  - 180-Day (25% APY)
  - 1-Year (40% APY)
- Reward calculation and claiming
- Emergency withdraw (penalties apply)

### 3. CAFRMikroloan.sol
**Microloan Contract**
- Collateral-backed loans for SMEs
- Stake CAFR as collateral (30% LTV)
- Interest accrual
- Liquidation for overdue loans

### 4. CAFRBusinessNFT.sol
**Business Verification NFTs**
- NFT-based KYC/verification badges
- Verification levels: Basic, Verified, Premium, Enterprise
- Expiry and renewal logic
- Batch minting support

### 5. CAFRDAO.sol
**DAO Governance**
- Proposal creation (requires 100M CAFR)
- Voting with token weight
- 7-day voting period
- 5% quorum threshold
- Proposal execution

### 6. CAFRTreasury.sol
**Multisig Treasury**
- Multi-signature transaction approval
- Configurable required approvals
- Transaction history
- Emergency timelock

## Setup

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your configuration
```

## Compile

```bash
npm run compile
```

## Test

```bash
npm test
```

## Deploy

### BSC Testnet
```bash
npm run deploy:bsc-testnet
```

### BSC Mainnet
```bash
npm run deploy:bsc-mainnet
```

## Contract Addresses (Testnet)
After deployment, addresses will be saved in `deployments.json`.

## Security Considerations
- All contracts use OpenZeppelin's battle-tested libraries
- Role-based access control for admin functions
- Reentrancy guards on critical functions
- Multi-sig requirements for treasury operations

## License
MIT
