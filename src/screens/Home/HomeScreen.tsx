import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Card } from '../../components/Card';
import { Colors, Spacing, FontSizes, FontWeights, BorderRadius } from '../../utils/theme';

interface HomeScreenProps {
  navigation: any;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome back</Text>
            <Text style={styles.title}>Connect Africa</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Text style={styles.notificationIcon}>🔔</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>$0.00</Text>
            <Text style={styles.statLabel}>Total Balance</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>0</Text>
            <Text style={styles.statLabel}>CAFR Earned</Text>
          </Card>
        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          <TouchableOpacity style={styles.actionItem} onPress={() => navigation.navigate('Wallet')}>
            <View style={[styles.actionIcon, { backgroundColor: Colors.primary + '20' }]}>
              <Text style={styles.actionEmoji}>📱</Text>
            </View>
            <Text style={styles.actionText}>Buy Data</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionItem} onPress={() => navigation.navigate('Finance')}>
            <View style={[styles.actionIcon, { backgroundColor: Colors.secondary + '20' }]}>
              <Text style={styles.actionEmoji}>💰</Text>
            </View>
            <Text style={styles.actionText}>Stake</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionItem} onPress={() => navigation.navigate('More', { screen: 'Remittance' })}>
            <View style={[styles.actionIcon, { backgroundColor: Colors.gold + '20' }]}>
              <Text style={styles.actionEmoji}>🌍</Text>
            </View>
            <Text style={styles.actionText}>Send</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionItem} onPress={() => navigation.navigate('More', { screen: 'NFTVerification' })}>
            <View style={[styles.actionIcon, { backgroundColor: Colors.purple + '20' }]}>
              <Text style={styles.actionEmoji}>✓</Text>
            </View>
            <Text style={styles.actionText}>Verify</Text>
          </TouchableOpacity>
        </View>

        {/* Features */}
        <Text style={styles.sectionTitle}>Explore Features</Text>
        <Card style={styles.featureCard}>
          <View style={styles.featureIcon}><Text style={styles.featureEmoji}>🤖</Text></View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>AI Rewards</Text>
            <Text style={styles.featureDesc}>Earn CAFR by contributing to AI development</Text>
            <TouchableOpacity onPress={() => navigation.navigate('More', { screen: 'AIRewards' })}>
              <Text style={styles.featureLink}>Start Earning →</Text>
            </TouchableOpacity>
          </View>
        </Card>
        <Card style={styles.featureCard}>
          <View style={styles.featureIcon}><Text style={styles.featureEmoji}>💼</Text></View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>SME Microfinance</Text>
            <Text style={styles.featureDesc}>Stake CAFR and access microloans for your business</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Finance')}>
              <Text style={styles.featureLink}>Learn More →</Text>
            </TouchableOpacity>
          </View>
        </Card>

        {/* Market Ticker */}
        <Card style={styles.tickerCard}>
          <Text style={styles.tickerTitle}>CAFR Token</Text>
          <View style={styles.tickerRow}>
            <Text style={styles.tickerPrice}>$0.000025</Text>
            <Text style={styles.tickerChange}>+0.00%</Text>
          </View>
          <Text style={styles.tickerDesc}>Powered by Binance Smart Chain</Text>
        </Card>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.lg,
  },
  greeting: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  title: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.bold,
    color: Colors.primary,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationIcon: {
    fontSize: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.bold,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  statLabel: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
  },
  sectionTitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
    marginTop: Spacing.lg,
  },
  actionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionItem: {
    alignItems: 'center',
    flex: 1,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  actionEmoji: {
    fontSize: 28,
  },
  actionText: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
  },
  featureCard: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  featureEmoji: {
    fontSize: 24,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
    marginBottom: 2,
  },
  featureDesc: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  featureLink: {
    fontSize: FontSizes.sm,
    color: Colors.primary,
    fontWeight: FontWeights.semibold,
  },
  tickerCard: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  tickerTitle: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  tickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  tickerPrice: {
    fontSize: FontSizes.xxl,
    fontWeight: FontWeights.bold,
    color: Colors.text,
    marginRight: Spacing.md,
  },
  tickerChange: {
    fontSize: FontSizes.sm,
    color: Colors.success,
    fontWeight: FontWeights.semibold,
  },
  tickerDesc: {
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
  },
});