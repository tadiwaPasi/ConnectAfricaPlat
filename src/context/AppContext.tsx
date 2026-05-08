import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';
import { User, Wallet, Transaction } from '../types';

interface AppContextType {
  user: User | null;
  wallet: Wallet | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  
  // Auth
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, firstName: string, lastName: string) => Promise<void>;
  logout: () => Promise<void>;
  
  // Wallet
  createWallet: () => Promise<Wallet>;
  importWallet: (privateKey: string) => Promise<Wallet>;
  
  // Transactions
  transactions: Transaction[];
  addTransaction: (tx: Transaction) => void;
  
  // Notifications
  notifications: any[];
  markNotificationRead: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    loadStoredData();
  }, []);

  const loadStoredData = async () => {
    try {
      const [storedUser, storedWallet] = await Promise.all([
        AsyncStorage.getItem('user'),
        AsyncStorage.getItem('wallet'),
      ]);
      
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      
      if (storedWallet) {
        setWallet(JSON.parse(storedWallet));
      }
    } catch (error) {
      console.error('Error loading stored data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const generateWalletAddress = async (): Promise<string> => {
    const randomBytes = await Crypto.getRandomBytesAsync(32);
    const address = '0x' + Array.from(randomBytes).map(b => b.toString(16).padStart(2, '0')).join('').substring(0, 40);
    return address;
  };

  const login = async (email: string, password: string) => {
    // Simulate authentication
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newUser: User = {
      id: await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, email + Date.now()),
      email,
      isVerified: false,
      kycStatus: 'pending',
      createdAt: new Date().toISOString(),
    };
    
    setUser(newUser);
    await AsyncStorage.setItem('user', JSON.stringify(newUser));
  };

  const register = async (email: string, password: string, firstName: string, lastName: string) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newUser: User = {
      id: await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, email + Date.now()),
      email,
      firstName,
      lastName,
      isVerified: false,
      kycStatus: 'pending',
      createdAt: new Date().toISOString(),
    };
    
    setUser(newUser);
    await AsyncStorage.setItem('user', JSON.stringify(newUser));
  };

  const logout = async () => {
    setUser(null);
    setWallet(null);
    await AsyncStorage.removeItem('user');
    await AsyncStorage.removeItem('wallet');
  };

  const createWallet = async (): Promise<Wallet> => {
    const address = await generateWalletAddress();
    
    const newWallet: Wallet = {
      address,
      balance: '0',
      tokens: [
        { symbol: 'CAFR', name: 'Connect Africa Token', balance: '0', value: '0', change24h: 0 },
      ],
      isWatchOnly: false,
    };
    
    setWallet(newWallet);
    await AsyncStorage.setItem('wallet', JSON.stringify(newWallet));
    return newWallet;
  };

  const importWallet = async (privateKey: string): Promise<Wallet> => {
    // In production, derive address from private key
    const address = await generateWalletAddress();
    
    const importedWallet: Wallet = {
      address,
      balance: '0',
      tokens: [
        { symbol: 'CAFR', name: 'Connect Africa Token', balance: '0', value: '0', change24h: 0 },
      ],
      isWatchOnly: false,
    };
    
    setWallet(importedWallet);
    await AsyncStorage.setItem('wallet', JSON.stringify(importedWallet));
    return importedWallet;
  };

  const addTransaction = (tx: Transaction) => {
    setTransactions(prev => [tx, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  return (
    <AppContext.Provider
      value={{
        user,
        wallet,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        createWallet,
        importWallet,
        transactions,
        addTransaction,
        notifications,
        markNotificationRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};