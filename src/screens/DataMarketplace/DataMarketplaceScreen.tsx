import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Colors, Spacing, FontSizes, FontWeights, BorderRadius } from '../../utils/theme';
import { DataPackage, DataProvider } from '../../types';

const MOCK_PROVIDERS: DataProvider[] = [
  { id: '1', name: 'MTN', country: 'Nigeria', logo: '📡', packages: [] },
  { id: '2', name: 'Vodacom', country: 'South Africa', logo: '📡', packages: [] },
  { id: '3', name: 'Safaricom', country: 'Kenya', logo: '📡', packages: [] },
];

const MOCK_PACKAGES: DataPackage[] = [
  { id: '1', provider: 'MTN', name: 'Daily Bundle', size: '100MB', price: '50', priceUSD: 0.07, validity: '1 day' },
  { id: '2', provider: 'MTN', name: 'Weekly Bundle', size: '750MB', price: '250', priceUSD: 0.35, validity: '7 days' },
  { id: '3', provider: 'MTN', name: 'Monthly Bundle', size: '1.5GB', price: '1000', priceUSD: 1.38, validity: '30 days' },
  { id: '4', provider: 'Vodacom', name: 'Daily Bundle', size: '200MB', price: '29', priceUSD: 1.55, validity: '1 day' },
  { id: '5', provider: 'Safaricom', name: 'Weekly Bundle', size: '1GB', price: '100', priceUSD: 0.86, validity: '7 days' },
];

interface DataMarketplaceScreenProps {
  navigation: any;
}

export const DataMarketplaceScreen: React.FC<DataMarketplaceScreenProps> = ({ navigation }) => {
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<DataPackage | null>(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePurchase = async () => {
    if (!selectedPackage || !phoneNumber) return;
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setLoading(false);
    alert('Data purchased successfully!');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Buy Data</Text>
          <Text style={styles.subtitle}>Purchase mobile data with CAFR</Text>
        </View>

        {/* Providers */}
        <Text style={styles.sectionTitle}>Select Provider</Text>
        <View style={styles.providersGrid}>
          {MOCK_PROVIDERS.map((provider) => (
            <TouchableOpacity
              key={provider.id}
              style={[
                styles.providerCard,
                selectedProvider === provider.id && styles.providerCardSelected,
              ]}
              onPress={() => setSelectedProvider(provider.id)}
            >
              <Text style={styles.providerLogo}>{provider.logo}</Text>
              <Text style={styles.providerName}>{provider.name}</Text>
              <Text style={styles.providerCountry}>{provider.country}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Packages */}
        <Text style={styles.sectionTitle}>Select Package</Text>
        {MOCK_PACKAGES.filter(p => !selectedProvider || p.provider === MOCK_PROVIDERS.find(pp => pp.id === selectedProvider)?.name)
          .map((pkg) => (
            <TouchableOpacity
              key={pkg.id}
              onPress={() => setSelectedPackage(pkg)}
            >
              <Card style={[
                styles.packageCard,
                selectedPackage?.id === pkg.id && styles.packageCardSelected,
              ]}>
                <View style={styles.packageHeader}>
                  <View>
                    <Text style={styles.packageName}>{pkg.name}</Text>
                    <Text style={styles.packageSize}>{pkg.size}</Text>
                  </View>
                  <View style={styles.packagePrice}>
                    <Text style={styles.priceAmount}>{pkg.price} CAFR</Text>
                    <Text style={styles.priceUSD}>${pkg.priceUSD}</Text>
                  </View>
                </View>
                <View style={styles.packageFooter}>
                  <Text style={styles.validity}>Valid for {pkg.validity}</Text>
                  <Text style={styles.provider}>{pkg.provider}</Text>
                </View>
              </Card>
            </TouchableOpacity>
          ))}

        {/* Phone Number */}
        {selectedPackage && (
          <View style={styles.purchaseSection}>
            <Input
              label="Phone Number"
              placeholder="Enter your phone number"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              keyboardType="phone-pad"
            />
            <Card style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Order Summary</Text>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Package:</Text>
                <Text style={styles.summaryValue}>{selectedPackage.size} {selectedPackage.name}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Price:</Text>
                <Text style={styles.summaryValue}>{selectedPackage.price} CAFR</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Fee:</Text>
                <Text style={styles.summaryValue}>0 CAFR</Text>
              </View>
              <View style={[styles.summaryRow, styles.totalRow]}>
                <Text style={styles.totalLabel}>Total:</Text>
                <Text style={styles.totalValue}>{selectedPackage.price} CAFR</Text>
              </View>
            </Card>
            <Button
              title="Purchase Data"
              onPress={handlePurchase}
              loading={loading}
              size="lg"
              disabled={!phoneNumber}
            />
          </View>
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
  sectionTitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
    marginTop: Spacing.lg,
  },
  providersGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  providerCard: {
    flex: 1,
    minWidth: '30%',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  providerCardSelected: {
    borderColor: Colors.primary,
  },
  providerLogo: {
    fontSize: 32,
    marginBottom: Spacing.xs,
  },
  providerName: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
  },
  providerCountry: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
  },
  packageCard: {
    marginBottom: Spacing.sm,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  packageCardSelected: {
    borderColor: Colors.primary,
  },
  packageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  packageName: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
  },
  packageSize: {
    fontSize: FontSizes.xs,
    color: Colors.primary,
    marginTop: 2,
  },
  packagePrice: {
    alignItems: 'flex-end',
  },
  priceAmount: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.bold,
    color: Colors.text,
  },
  priceUSD: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
  },
  packageFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  validity: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
  },
  provider: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
  },
  purchaseSection: {
    marginTop: Spacing.lg,
  },
  summaryCard: {
    marginBottom: Spacing.lg,
  },
  summaryTitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  summaryLabel: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  summaryValue: {
    fontSize: FontSizes.sm,
    color: Colors.text,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: Spacing.sm,
    marginTop: Spacing.sm,
  },
  totalLabel: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
  },
  totalValue: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.bold,
    color: Colors.primary,
  },
});