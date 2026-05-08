// Types for Connect Africa Mobile App

export interface User {
  id: string;
  email: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
  walletAddress?: string;
  isVerified: boolean;
  kycStatus: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface Wallet {
  address: string;
  balance: string;
  tokens: TokenBalance[];
  isWatchOnly: boolean;
}

export interface TokenBalance {
  symbol: string;
  name: string;
  balance: string;
  value: string;
  change24h?: number;
}

export interface Transaction {
  id: string;
  type: 'send' | 'receive' | 'swap' | 'stake' | 'unstake' | 'reward' | 'loan' | 'repayment';
  amount: string;
  token: string;
  from: string;
  to: string;
  status: 'pending' | 'completed' | 'failed';
  timestamp: string;
  hash?: string;
  fee?: string;
  description?: string;
}

export interface DataProvider {
  id: string;
  name: string;
  country: string;
  logo: string;
  packages: DataPackage[];
}

export interface DataPackage {
  id: string;
  provider: string;
  name: string;
  size: string;
  price: string;
  priceUSD: number;
  validity: string;
  description?: string;
}

export interface StakingPool {
  id: string;
  name: string;
  apy: number;
  minStake: string;
  maxStake?: string;
  lockPeriod: number;
  totalStaked: string;
  rewards: string;
}

export interface Loan {
  id: string;
  amount: string;
  interestRate: number;
  term: number;
  status: 'pending' | 'active' | 'repaid' | 'defaulted';
  collateral: string;
  startDate: string;
  dueDate: string;
  repayments: Repayment[];
}

export interface Repayment {
  id: string;
  amount: string;
  date: string;
  status: 'pending' | 'paid' | 'missed';
}

export interface NFTVerification {
  id: string;
  businessName: string;
  registrationNumber: string;
  status: 'pending' | 'verified' | 'rejected';
  mintTxHash?: string;
  tokenId?: string;
  mintedAt?: string;
  badge?: string;
}

export interface AIRewardTask {
  id: string;
  type: 'chatbot' | 'data_labeling' | 'survey' | 'feedback' | 'business_insight';
  title: string;
  description: string;
  reward: string;
  status: 'available' | 'completed' | 'rewarded';
  completedAt?: string;
}

export interface RemittanceQuote {
  amount: string;
  currency: string;
  receiveAmount: string;
  receiveCurrency: string;
  fee: string;
  exchangeRate: number;
  estimatedDelivery: string;
  payoutMethods: PayoutMethod[];
}

export interface PayoutMethod {
  id: string;
  name: string;
  type: 'bank' | 'mobile_money' | 'cash' | 'wallet';
  fee: string;
  delay: string;
}

export interface Notification {
  id: string;
  type: 'reward' | 'transfer' | 'governance' | 'system';
  title: string;
  message: string;
  read: boolean;
  timestamp: string;
  data?: any;
}

// Navigation Types
export type RootStackParamList = {
  Splash: undefined;
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  WalletConnect: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Wallet: undefined;
  Data: undefined;
  Finance: undefined;
  More: undefined;
};

export type MoreStackParamList = {
  MoreHome: undefined;
  AIRewards: undefined;
  NFTVerification: undefined;
  Remittance: undefined;
  Settings: undefined;
};