import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Colors, Spacing, FontSizes, FontWeights, BorderRadius } from '../../utils/theme';

interface WalletScreenProps {
  navigation: any;
}

export const WalletScreen: React.FC<WalletScreenProps> = ({ navigation }) => {
  const { wallet, createWallet, transactions } = useApp();
  const [loading, setLoading] = useState(false);

  const handleCreateWallet = async () => {
    setLoading(true);
    try {
      await createWallet();
    } catch (error) {
      console.error('Error creating wallet:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatAddress = (address: string) => {
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  };

  if (!wallet) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>No Wallet Found</Text>
          <Text style={styles.emptySubtitle}>Create a new wallet or import an existing one to get started</Text>
          <Button
            title="Create New Wallet"
            onPress={handleCreateWallet}
            loading={loading}
            size="lg"
            style={styles.createButton}
          />
          <Button
            title="Import Wallet"
            onPress={() => {}}
            variant="outline"
            size="lg"
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Wallet Header */}
        <View style={styles.walletHeader}>
          <View style={styles.walletInfo}>
            <Text style={styles.walletLabel}>Total Balance</Text>
            <Text style={styles.balance}>$0.00</Text>
            <Text style={styles.balanceTokens}>0.00 CAFR</Text>
          </View>
          <View style={styles.walletActions}>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionButtonText}>Send</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, styles.actionButtonSecondary]}>
              <Text style={[styles.actionButtonText, styles.actionButtonTextSecondary]}>Receive</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Wallet Address Card */}
        <Card style={styles.addressCard}>
          <Text style={styles.addressLabel}>Wallet Address</Text>
          <Text style={styles.address} selectable>{wallet.address}</Text>
          <View style={styles.addressActions}>
            <Button title="Copy" onPress={() => {}} variant="outline" size="sm" />
            <Button title="Share" onPress={() => {}} variant="outline" size="sm" style={styles.shareButton} />
          </View>
        </Card>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.quickAction} onPress={() => navigation.navigate('DataMarketplace')}>
            <View style={[styles.quickActionIcon, { backgroundColor: Colors.primary + '20' }]}>
              <Text style={styles.quickActionEmoji}>📱</Text>
            </View>
            <Text style={styles.quickActionText}>Buy Data</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction} onPress={() => navigation.navigate('Remittance')}>
            <View style={[styles.quickActionIcon, { backgroundColor: Colors.secondary + '20' }]}>
              <Text style={styles.quickActionEmoji}>🌍</Text>
            </View>
            <Text style={styles.quickActionText}>Send</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction} onPress={() => navigation.navigate('Microfinance')}>
            <View style={[styles.quickActionIcon, { backgroundColor: Colors.gold + '20' }]}>
              <Text style={styles.quickActionEmoji}>💰</Text>
            </View>
            <Text style={styles.quickActionText}>Stake</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction} onPress={() => navigation.navigate('NFTVerification')}>
            <View style={[styles.quickActionIcon, { backgroundColor: Colors.purple + '20' }]}>
              <Text style={styles.quickActionEmoji}>✓</Text>
            </View>
            <Text style={styles.quickActionText}>Verify</Text>
          </TouchableOpacity>
        </View>

        {/* Token Balances */}
        <Card style={styles.tokensCard}>
          <Text style={styles.sectionTitle}>Token Balances</Text>
          {wallet.tokens.map((token, index) => (
            <View key={index} style={styles.tokenRow}>
              <View style={styles.tokenInfo}>
                <Text style={styles.tokenSymbol}>{token.symbol}</Text>
                <Text style={styles.tokenName}>{token.name}</Text>
              </View>
              <View style={styles.tokenBalance}>
                <Text style={styles.tokenAmount}>{token.balance}</Text>
                <Text style={styles.tokenValue}>${token.value}</Text>
              </View>
            </View>
          ))}
        </Card>

        {/* Recent Transactions */}
        <View style={styles.transactionsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Transactions</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          {transactions.length === 0 ? (
            <Card>
              <Text style={styles.emptyTransactions}>No transactions yet</Text>
            </Card>
          ) : (
            transactions.slice(0, 5).map((tx, index) => (
              <Card key={index} style={styles.transactionCard}>
                <View style={styles.transactionIcon}>
                  <Text>{tx.type === 'send' ? '↑' : tx.type === 'receive' ? '↓' : '↔'}</Text>
                </View>
                <View style={styles.transactionInfo}>
                  <Text style={styles.transactionType}>
                    {tx.type.charAt(0).toUpperCase() + tx.type.slice(1)}
                  </Text>
                  <Text style={styles.transactionDate}>
                    {new Date(tx.timestamp).toLocaleDateString()}
                  </Text>
                </View>
                <View style={styles.transactionAmount}>
                  <Text style={[
                    styles.amount,
                    tx.type === 'receive' ? styles.positive : styles.negative
                  ]}>
                    {tx.type === 'receive' ? '+' : '-'}{tx.amount} {tx.token}
                  </Text>
                </View>
              </Card>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    padding: Spacing.lg,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  emptyTitle: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.bold,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  createButton: {
    marginBottom: Spacing.md,
    width: '100%',
  },
  walletHeader: {
    marginBottom: Spacing.lg,
  },
  walletInfo: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  walletLabel: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  balance: {
    fontSize: FontSizes.xxxl,
    fontWeight: FontWeights.bold,
    color: Colors.text,
  },
  balanceTokens: {
    fontSize: FontSizes.lg,
    color: Colors.primary,
    marginTop: Spacing.xs,
  },
  walletActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.md,
  },
  actionButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.md,
  },
  actionButtonSecondary: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  actionButtonText: {
    color: Colors.text,
    fontWeight: FontWeights.semibold,
    fontSize: FontSizes.md,
  },
  actionButtonTextSecondary: {
    color: Colors.primary,
  },
  addressCard: {
    marginBottom: Spacing.lg,
  },
  addressLabel: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  address: {
    fontSize: FontSizes.sm,
    color: Colors.text,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    marginBottom: Spacing.md,
  },
  addressActions: {
    flexDirection: 'row',
  },
  shareButton: {
    marginLeft: Spacing.sm,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  quickAction: {
    alignItems: 'center',
    flex: 1,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  quickActionEmoji: {
    fontSize: 20,
  },
  quickActionText: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
  },
  tokensCard: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  tokenRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  tokenInfo: {},
  tokenSymbol: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
  },
  tokenName: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
  },
  tokenBalance: {
    alignItems: 'flex-end',
  },
  tokenAmount: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
  },
  tokenValue: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
  },
  transactionsSection: {
    marginBottom: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  seeAllText: {
    fontSize: FontSizes.sm,
    color: Colors.primary,
  },
  emptyTransactions: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    textAlign: 'center',
    padding: Spacing.lg,
  },
  transactionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionType: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.medium,
    color: Colors.text,
  },
  transactionDate: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
  },
  transactionAmount: {},
  amount: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
  },
  positive: {
    color: Colors.success,
  },
  negative: {
    color: Colors.error,
  },
});