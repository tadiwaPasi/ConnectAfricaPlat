import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Colors, Spacing, FontSizes, FontWeights, BorderRadius } from '../../utils/theme';
import { StakingPool, Loan } from '../../types';

const STAKING_POOLS: StakingPool[] = [
  { id: '1', name: 'CAFR Staking Pool', apy: 12, minStake: '1000', lockPeriod: 30, totalStaked: '1000000', rewards: '50000' },
  { id: '2', name: 'CAFR Earn', apy: 18, minStake: '5000', lockPeriod: 90, totalStaked: '2500000', rewards: '120000' },
  { id: '3', name: 'CAFR Max', apy: 24, minStake: '10000', lockPeriod: 180, totalStaked: '5000000', rewards: '250000' },
];

const MOCK_LOANS: Loan[] = [];

interface MicrofinanceScreenProps {
  navigation: any;
}

export const MicrofinanceScreen: React.FC<MicrofinanceScreenProps> = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState<'stake' | 'loan'>('stake');
  const [stakeAmount, setStakeAmount] = useState('');
  const [selectedPool, setSelectedPool] = useState<StakingPool | null>(null);
  const [loading, setLoading] = useState(false);

  const handleStake = async () => {
    if (!selectedPool || !stakeAmount) return;
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setLoading(false);
    alert('Staking successful!');
    setStakeAmount('');
  };

  const calculateEstimation = () => {
    if (!selectedPool || !stakeAmount) return '0';
    const amount = parseFloat(stakeAmount);
    const dailyRate = selectedPool.apy / 365 / 100;
    return (amount * dailyRate * selectedPool.lockPeriod).toFixed(2);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Microfinance</Text>
          <Text style={styles.subtitle}>Stake CAFR and access microloans</Text>
        </View>

        {/* Tab Switcher */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'stake' && styles.tabActive]}
            onPress={() => setActiveTab('stake')}
          >
            <Text style={[styles.tabText, activeTab === 'stake' && styles.tabTextActive]}>Stake</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'loan' && styles.tabActive]}
            onPress={() => setActiveTab('loan')}
          >
            <Text style={[styles.tabText, activeTab === 'loan' && styles.tabTextActive]}>Loans</Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'stake' ? (
          <>
            {/* Staking Pools */}
            <Text style={styles.sectionTitle}>Staking Pools</Text>
            {STAKING_POOLS.map((pool) => (
              <TouchableOpacity
                key={pool.id}
                onPress={() => setSelectedPool(pool)}
              >
                <Card style={[
                  styles.poolCard,
                  selectedPool?.id === pool.id && styles.poolCardSelected,
                ]}>
                  <View style={styles.poolHeader}>
                    <Text style={styles.poolName}>{pool.name}</Text>
                    <View style={styles.apyBadge}>
                      <Text style={styles.apyText}>{pool.apy}% APY</Text>
                    </View>
                  </View>
                  <View style={styles.poolDetails}>
                    <View style={styles.poolDetail}>
                      <Text style={styles.detailLabel}>Min Stake</Text>
                      <Text style={styles.detailValue}>{pool.minStake} CAFR</Text>
                    </View>
                    <View style={styles.poolDetail}>
                      <Text style={styles.detailLabel}>Lock Period</Text>
                      <Text style={styles.detailValue}>{pool.lockPeriod} days</Text>
                    </View>
                    <View style={styles.poolDetail}>
                      <Text style={styles.detailLabel}>Total Staked</Text>
                      <Text style={styles.detailValue}>{parseInt(pool.totalStaked).toLocaleString()}</Text>
                    </View>
                  </View>
                </Card>
              </TouchableOpacity>
            ))}

            {/* Stake Form */}
            {selectedPool && (
              <View style={styles.stakeForm}>
                <Text style={styles.sectionTitle}>Stake CAFR</Text>
                <Input
                  label="Amount to Stake"
                  placeholder="Enter amount"
                  value={stakeAmount}
                  onChangeText={setStakeAmount}
                  keyboardType="numeric"
                />
                <Card style={styles.estimateCard}>
                  <View style={styles.estimateRow}>
                    <Text style={styles.estimateLabel}>Est. Rewards</Text>
                    <Text style={styles.estimateValue}>{calculateEstimation()} CAFR</Text>
                  </View>
                  <View style={styles.estimateRow}>
                    <Text style={styles.estimateLabel}>Lock Period</Text>
                    <Text style={styles.estimateValue}>{selectedPool.lockPeriod} days</Text>
                  </View>
                </Card>
                <Button
                  title="Stake Now"
                  onPress={handleStake}
                  loading={loading}
                  disabled={!stakeAmount || parseFloat(stakeAmount) < parseFloat(selectedPool.minStake)}
                  size="lg"
                />
                {stakeAmount && parseFloat(stakeAmount) < parseFloat(selectedPool.minStake) && (
                  <Text style={styles.errorText}>Minimum stake is {selectedPool.minStake} CAFR</Text>
                )}
              </View>
            )}
          </>
        ) : (
          <>
            {/* Loan Section */}
            <Text style={styles.sectionTitle}>Your Loans</Text>
            {MOCK_LOANS.length === 0 ? (
              <Card style={styles.emptyCard}>
                <Text style={styles.emptyText}>No active loans</Text>
                <Button
                  title="Apply for a Loan"
                  onPress={() => {}}
                  variant="outline"
                  style={styles.applyButton}
                />
              </Card>
            ) : (
              MOCK_LOANS.map((loan) => (
                <Card key={loan.id} style={styles.loanCard}>
                  <View style={styles.loanHeader}>
                    <Text style={styles.loanAmount}>{loan.amount} CAFR</Text>
                    <Text style={[styles.loanStatus, styles[`loanStatus_${loan.status}`]]}>
                      {loan.status.toUpperCase()}
                    </Text>
                  </View>
                  <View style={styles.loanDetails}>
                    <Text style={styles.loanDetail}>Interest: {loan.interestRate}%</Text>
                    <Text style={styles.loanDetail}>Due: {loan.dueDate}</Text>
                  </View>
                </Card>
              ))
            )}

            {/* Loan Calculator */}
            <Text style={styles.sectionTitle}>Loan Eligibility Calculator</Text>
            <Card style={styles.calculatorCard}>
              <Text style={styles.calculatorTitle}>Check Your Eligibility</Text>
              <Text style={styles.calculatorDesc}>Based on your staking history and account age</Text>
              <Button
                title="Check Eligibility"
                onPress={() => {}}
                variant="outline"
              />
            </Card>
          </>
        )}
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
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.bold,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.xs,
    marginBottom: Spacing.lg,
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    borderRadius: BorderRadius.sm,
  },
  tabActive: {
    backgroundColor: Colors.primary,
  },
  tabText: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.medium,
    color: Colors.textSecondary,
  },
  tabTextActive: {
    color: Colors.text,
  },
  sectionTitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
    marginTop: Spacing.lg,
  },
  poolCard: {
    marginBottom: Spacing.md,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  poolCardSelected: {
    borderColor: Colors.primary,
  },
  poolHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  poolName: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
  },
  apyBadge: {
    backgroundColor: Colors.primary + '20',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  apyText: {
    color: Colors.primary,
    fontWeight: FontWeights.bold,
    fontSize: FontSizes.sm,
  },
  poolDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  poolDetail: {
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  detailValue: {
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
  },
  stakeForm: {
    marginTop: Spacing.lg,
  },
  estimateCard: {
    marginBottom: Spacing.lg,
  },
  estimateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  estimateLabel: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  estimateValue: {
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.semibold,
    color: Colors.primary,
  },
  errorText: {
    color: Colors.error,
    fontSize: FontSizes.sm,
    marginTop: Spacing.sm,
    textAlign: 'center',
  },
  emptyCard: {
    alignItems: 'center',
    padding: Spacing.xl,
  },
  emptyText: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    marginBottom: Spacing.lg,
  },
  applyButton: {
    marginTop: Spacing.md,
  },
  loanCard: {
    marginBottom: Spacing.md,
  },
  loanHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  loanAmount: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.bold,
    color: Colors.text,
  },
  loanStatus: {
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.bold,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  loanStatus_pending: {
    backgroundColor: Colors.warning + '20',
    color: Colors.warning,
  },
  loanStatus_active: {
    backgroundColor: Colors.success + '20',
    color: Colors.success,
  },
  loanStatus_repaid: {
    backgroundColor: Colors.info + '20',
    color: Colors.info,
  },
  loanDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  loanDetail: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  calculatorCard: {
    alignItems: 'center',
  },
  calculatorTitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  calculatorDesc: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.lg,
    textAlign: 'center',
  },
});