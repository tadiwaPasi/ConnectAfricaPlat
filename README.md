# Connect Africa - Mobile App

A React Native (Expo) mobile application for the Connect Africa blockchain-powered utility ecosystem.

## Features

### Core Features
- **Authentication**: Email signup/login, wallet connect, social auth support
- **Wallet**: Create/import wallet, portfolio dashboard, token balances, QR payments, transaction history
- **Data Marketplace**: Buy mobile data bundles with CAFR token (MTN, Vodacom, Safaricom)
- **Microfinance**: Stake CAFR for rewards, access microloans
- **AI Rewards**: Earn CAFR by contributing to AI development (chatbot interactions, data labeling, surveys)
- **NFT Verification**: Business verification NFT minting
- **Remittance**: Send CAFR globally with low fees

### Design System
- Dark mode primary theme
- Green (#00D68F) and Electric Blue (#0095FF) accents
- Premium fintech aesthetic inspired by Coinbase, Binance, Flutterwave

## Tech Stack

- **Framework**: React Native with Expo SDK 52
- **Language**: TypeScript
- **Navigation**: React Navigation 7 (Native Stack + Bottom Tabs)
- **State Management**: React Context API
- **Storage**: AsyncStorage for local persistence
- **Blockchain**: BEP-20 token (CAFR) on Binance Smart Chain

## Project Structure

```
ConnectAfrica/
├── App.tsx                 # App entry point
├── app.json               # Expo configuration
├── package.json           # Dependencies
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Header.tsx
│   │   └── Input.tsx
│   ├── context/           # App state management
│   │   └── AppContext.tsx
│   ├── navigation/       # Navigation configuration
│   │   └── AppNavigator.tsx
│   ├── screens/          # Screen components
│   │   ├── Auth/         # Login, Register, WalletConnect
│   │   ├── Wallet/       # Wallet dashboard, transactions
│   │   ├── DataMarketplace/  # Buy data bundles
│   │   ├── Microfinance/ # Staking and loans
│   │   ├── AIRewards/    # AI task rewards
│   │   ├── NFTVerification/  # Business NFT minting
│   │   ├── Remittance/  # Global transfers
│   │   ├── Settings/     # Profile, security, KYC
│   │   └── Home/         # Home dashboard
│   ├── types/            # TypeScript definitions
│   │   └── index.ts
│   └── utils/            # Utilities and theme
│       └── theme.ts
└── assets/              # Images and fonts
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app (iOS/Android) for testing

### Installation

```bash
# Install dependencies
npm install

# Start development server
npx expo start

# Run on iOS simulator
npx expo start --ios

# Run on Android emulator
npx expo start --android
```

### Build for Production

```bash
# Generate native projects
npx expo prebuild

# Build Android APK
cd android && ./gradlew assembleRelease

# Build iOS
cd ios && xcodebuild -workspace YourApp.xcworkspace -scheme YourApp -configuration Release archive
```

## Design System

### Colors
- Background: `#0a0f1a`
- Surface: `#111827`
- Card: `#1a2234`
- Primary (Green): `#00D68F`
- Secondary (Blue): `#0095FF`
- Text: `#FFFFFF`
- Text Secondary: `#9CA3AF`

### Typography
- Font: System default (San Francisco on iOS, Roboto on Android)
- Sizes: 12, 14, 16, 18, 24, 32, 40

## Connect Africa Ecosystem

Connect Africa is a token-powered digital platform built around CAFR, a utility token on Binance Smart Chain (BEP-20).

Target markets: South Africa, Nigeria, Kenya

### Tokenomics
- Total Supply: 1 Trillion CAFR
- Tax: 5% (1% burn, 2% staking rewards, 2% liquidity)

## License

Proprietary - Connect Africa