import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Colors, Spacing, FontSizes, FontWeights, BorderRadius } from '../../utils/theme';
import { NFTVerification } from '../../types';

interface NFTVerificationScreenProps {
  navigation: any;
}

export const NFTVerificationScreen: React.FC<NFTVerificationScreenProps> = ({ navigation }) => {
  const [businessName, setBusinessName] = useState('');
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [verification, setVerification] = useState<NFTVerification | null>(null);

  const handleSubmit = async () => {
    if (!businessName || !registrationNumber) return;
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setVerification({
      id: '1',
      businessName,
      registrationNumber,
      status: 'pending',
    });
    setLoading(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'verified':
        return { bg: Colors.success + '20', color: Colors.success, text: 'VERIFIED' };
      case 'rejected':
        return { bg: Colors.error + '20', color: Colors.error, text: 'REJECTED' };
      default:
        return { bg: Colors.warning + '20', color: Colors.warning, text: 'PENDING' };
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Business Verification</Text>
          <Text style={styles.subtitle}>Mint your business verification NFT</Text>
        </View>

        {/* Benefits */}
        <Card style={styles.benefitsCard}>
          <Text style={styles.benefitsTitle}>Verification Benefits</Text>
          <View style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>✓</Text>
            <Text style={styles.benefitText}>Access to SME microloans</Text>
          </View>
          <View style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>✓</Text>
            <Text style={styles.benefitText}>Higher transaction limits</Text>
          </View>
          <View style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>✓</Text>
            <Text style={styles.benefitText}>Trusted business badge</Text>
          </View>
          <View style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>✓</Text>
            <Text style={styles.benefitText}>Priority partner onboarding</Text>
          </View>
        </Card>

        {/* Current Verification Status */}
        {verification && (
          <Card style={styles.statusCard}>
            <View style={styles.statusHeader}>
              <Text style={styles.statusTitle}>Verification Status</Text>
              <View style={[styles.statusBadge, { backgroundColor: getStatusBadge(verification.status).bg }]}>
                <Text style={[styles.statusBadgeText, { color: getStatusBadge(verification.status).color }]}>
                  {getStatusBadge(verification.status).text}
                </Text>
              </View>
            </View>
            <View style={styles.statusDetails}>
              <View style={styles.statusRow}>
                <Text style={styles.statusLabel}>Business:</Text>
                <Text style={styles.statusValue}>{verification.businessName}</Text>
              </View>
              <View style={styles.statusRow}>
                <Text style={styles.statusLabel}>Registration:</Text>
                <Text style={styles.statusValue}>{verification.registrationNumber}</Text>
              </View>
            </View>
          </Card>
        )}

        {/* Submission Form */}
        {!verification && (
          <View style={styles.formSection}>
            <Text style={styles.sectionTitle}>Submit for Verification</Text>
            <Input
              label="Business Name"
              placeholder="Enter your business name"
              value={businessName}
              onChangeText={setBusinessName}
            />
            <Input
              label="Registration Number"
              placeholder="Enter business registration number"
              value={registrationNumber}
              onChangeText={setRegistrationNumber}
            />
            <Card style={styles.infoCard}>
              <Text style={styles.infoTitle}>What happens next?</Text>
              <Text style={styles.infoText}>1. Submit your business documents</Text>
              <Text style={styles.infoText}>2. Our team reviews your application</Text>
              <Text style={styles.infoText}>3. Receive your verification NFT badge</Text>
            </Card>
            <Button
              title="Submit for Verification"
              onPress={handleSubmit}
              loading={loading}
              disabled={!businessName || !registrationNumber}
              size="lg"
            />
          </View>
        )}

        {/* Verified Businesses */}
        {verification?.status === 'verified' && (
          <Card style={styles.nftCard}>
            <View style={styles.nftBadge}>
              <Text style={styles.nftBadgeText}>✓</Text>
            </View>
            <Text style={styles.nftTitle}>Verified Business NFT</Text>
            <Text style={styles.nftDesc}>Your business has been verified on-chain</Text>
            <View style={styles.nftDetails}>
              <Text style={styles.nftDetail}>Token ID: #000001</Text>
              <Text style={styles.nftDetail}>Minted: {new Date().toLocaleDateString()}</Text>
            </View>
          </Card>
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
  benefitsCard: {
    marginBottom: Spacing.lg,
  },
  benefitsTitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  benefitIcon: {
    color: Colors.primary,
    fontSize: FontSizes.md,
    marginRight: Spacing.md,
  },
  benefitText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  statusCard: {
    marginBottom: Spacing.lg,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  statusTitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
  },
  statusBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  statusBadgeText: {
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.bold,
  },
  statusDetails: {},
  statusRow: {
    flexDirection: 'row',
    marginBottom: Spacing.xs,
  },
  statusLabel: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    width: 100,
  },
  statusValue: {
    fontSize: FontSizes.sm,
    color: Colors.text,
  },
  formSection: {
    marginTop: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  infoCard: {
    marginBottom: Spacing.lg,
  },
  infoTitle: {
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  infoText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  nftCard: {
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  nftBadge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.success + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  nftBadgeText: {
    fontSize: 32,
    color: Colors.success,
  },
  nftTitle: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.bold,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  nftDesc: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  nftDetails: {
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  nftDetail: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
});