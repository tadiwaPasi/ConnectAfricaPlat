import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Colors, Spacing, FontSizes, FontWeights, BorderRadius } from '../../utils/theme';
import { RemittanceQuote, PayoutMethod } from '../../types';

const COUNTRIES = ['Nigeria', 'Kenya', 'South Africa', 'Ghana', 'Tanzania', 'Uganda'];
const CURRENCIES = { Nigeria: 'NGN', Kenya: 'KES', 'South Africa': 'ZAR', Ghana: 'GHS', Tanzania: 'TZS', Uganda: 'UGX' };

interface RemittanceScreenProps {
  navigation: any;
}

export const RemittanceScreen: React.FC<RemittanceScreenProps> = ({ navigation }) => {
  const [amount, setAmount] = useState('');
  const [country, setCountry] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [recipientNumber, setRecipientNumber] = useState('');
  const [selectedPayout, setSelectedPayout] = useState<string>('');
  const [showQuote, setShowQuote] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleGetQuote = async () => {
    if (!amount || !country || !recipientName || !recipientNumber) return;
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setShowQuote(true);
    setLoading(false);
  };

  const handleSend = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setLoading(false);
    alert('Transfer initiated successfully!');
  };

  const fee = showQuote ? (parseFloat(amount) * 0.01).toFixed(2) : '0.00';
  const exchangeRate = 0.0023;
  const receiveAmount = showQuote && amount ? (parseFloat(amount) * exchangeRate).toFixed(2) : '0.00';

  const payoutMethods: PayoutMethod[] = [
    { id: 'mobile', name: 'Mobile Money', type: 'mobile_money', fee: '0.50', delay: 'Instant' },
    { id: 'bank', name: 'Bank Transfer', type: 'bank', fee: '1.00', delay: '1-2 hours' },
    { id: 'cash', name: 'Cash Pickup', type: 'cash', fee: '2.00', delay: '24 hours' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Send Money</Text>
          <Text style={styles.subtitle}>Transfer CAFR globally with low fees</Text>
        </View>

        {/* Amount Input */}
        <Card style={styles.amountCard}>
          <Text style={styles.amountLabel}>You Send</Text>
          <View style={styles.amountInput}>
            <Input
              placeholder="0.00"
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              containerStyle={styles.amountInputField}
            />
            <Text style={styles.tokenLabel}>CAFR</Text>
          </View>
          {amount && (
            <Text style={styles.usdEquivalent}>≈ ${(parseFloat(amount) * 0.000025).toFixed(2)} USD</Text>
          )}
        </Card>

        {/* Country Selection */}
        <Text style={styles.sectionTitle}>Recipient Country</Text>
        <View style={styles.countryGrid}>
          {COUNTRIES.map((c) => (
            <TouchableOpacity
              key={c}
              style={[styles.countryButton, country === c && styles.countryButtonSelected]}
              onPress={() => setCountry(c)}
            >
              <Text style={[styles.countryText, country === c && styles.countryTextSelected]}>{c}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recipient Details */}
        <Text style={styles.sectionTitle}>Recipient Details</Text>
        <Input
          label="Recipient Name"
          placeholder="Full name"
          value={recipientName}
          onChangeText={setRecipientName}
        />
        <Input
          label="Phone Number / Account"
          placeholder="Enter account number"
          value={recipientNumber}
          onChangeText={setRecipientNumber}
          keyboardType="phone-pad"
        />

        {/* Payout Method */}
        <Text style={styles.sectionTitle}>Payout Method</Text>
        {payoutMethods.map((method) => (
          <TouchableOpacity
            key={method.id}
            onPress={() => setSelectedPayout(method.id)}
          >
            <Card style={[
              styles.payoutCard,
              selectedPayout === method.id && styles.payoutCardSelected,
            ]}>
              <View style={styles.payoutInfo}>
                <Text style={styles.payoutName}>{method.name}</Text>
                <Text style={styles.payoutDetails}>Fee: ${method.fee} • {method.delay}</Text>
              </View>
              <View style={[styles.payoutRadio, selectedPayout === method.id && styles.payoutRadioSelected]}>
                {selectedPayout === method.id && <View style={styles.payoutRadioInner} />}
              </View>
            </Card>
          </TouchableOpacity>
        ))}

        {!showQuote ? (
          <Button
            title="Get Quote"
            onPress={handleGetQuote}
            loading={loading}
            disabled={!amount || !country || !recipientName || !recipientNumber || !selectedPayout}
            size="lg"
          />
        ) : (
          <>
            {/* Quote Summary */}
            <Card style={styles.quoteCard}>
              <Text style={styles.quoteTitle}>Transfer Quote</Text>
              <View style={styles.quoteRow}>
                <Text style={styles.quoteLabel}>You Send</Text>
                <Text style={styles.quoteValue}>{amount} CAFR</Text>
              </View>
              <View style={styles.quoteRow}>
                <Text style={styles.quoteLabel}>Fee</Text>
                <Text style={styles.quoteValue}>{fee} CAFR</Text>
              </View>
              <View style={styles.quoteRow}>
                <Text style={styles.quoteLabel}>Exchange Rate</Text>
                <Text style={styles.quoteValue}>1 CAFR = {exchangeRate} {CURRENCIES[country as keyof typeof CURRENCIES] || 'USD'}</Text>
              </View>
              <View style={styles.quoteRow}>
                <Text style={styles.quoteLabel}>Recipient Gets</Text>
                <Text style={styles.quoteValueLarge}>{receiveAmount} {CURRENCIES[country as keyof typeof CURRENCIES] || 'USD'}</Text>
              </View>
              <View style={styles.quoteRow}>
                <Text style={styles.quoteLabel}>Delivery Time</Text>
                <Text style={styles.quoteValue}>{payoutMethods.find(m => m.id === selectedPayout)?.delay}</Text>
              </View>
            </Card>

            <Button
              title="Send Now"
              onPress={handleSend}
              loading={loading}
              size="lg"
              style={styles.sendButton}
            />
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
  amountCard: {
    marginBottom: Spacing.lg,
  },
  amountLabel: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  amountInput: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  amountInputField: {
    flex: 1,
    marginBottom: 0,
  },
  tokenLabel: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.bold,
    color: Colors.primary,
    marginLeft: Spacing.md,
  },
  usdEquivalent: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  sectionTitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
    marginTop: Spacing.lg,
  },
  countryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  countryButton: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  countryButtonSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '10',
  },
  countryText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  countryTextSelected: {
    color: Colors.primary,
    fontWeight: FontWeights.semibold,
  },
  payoutCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  payoutCardSelected: {
    borderColor: Colors.primary,
  },
  payoutInfo: {
    flex: 1,
  },
  payoutName: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
    marginBottom: 2,
  },
  payoutDetails: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  payoutRadio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  payoutRadioSelected: {
    borderColor: Colors.primary,
  },
  payoutRadioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.primary,
  },
  quoteCard: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  quoteTitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  quoteRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  quoteLabel: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  quoteValue: {
    fontSize: FontSizes.sm,
    color: Colors.text,
  },
  quoteValueLarge: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.bold,
    color: Colors.primary,
  },
  sendButton: {
    marginTop: Spacing.md,
  },
});