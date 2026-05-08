import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Colors, Spacing, FontSizes, FontWeights, BorderRadius } from '../../utils/theme';

interface SettingsScreenProps {
  navigation: any;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ navigation }) => {
  const { user, wallet, logout } = useApp();
  const [biometricAuth, setBiometricAuth] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', onPress: logout, style: 'destructive' },
    ]);
  };

  const MenuItem = ({ icon, title, subtitle, onPress, showArrow = true }: any) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuIcon}><Text style={styles.menuIconText}>{icon}</Text></View>
      <View style={styles.menuContent}>
        <Text style={styles.menuTitle}>{title}</Text>
        {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
      </View>
      {showArrow && <Text style={styles.menuArrow}>›</Text>}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
        </View>

        {/* Profile Card */}
        <Card style={styles.profileCard}>
          <View style={styles.profileAvatar}>
            <Text style={styles.profileInitials}>
              {user?.firstName?.[0] || user?.email?.[0] || 'U'}
            </Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : 'User'}</Text>
            <Text style={styles.profileEmail}>{user?.email || 'No email'}</Text>
            {wallet && <Text style={styles.profileWallet}>{wallet.address.substring(0, 8)}...{wallet.address.substring(wallet.address.length - 6)}</Text>}
          </View>
          <Button title="Edit" onPress={() => {}} variant="ghost" size="sm" />
        </Card>

        {/* Security Section */}
        <Text style={styles.sectionTitle}>Security</Text>
        <Card style={styles.sectionCard}>
          <MenuItem icon="🔐" title="Change Password" subtitle="Update your password" onPress={() => {}} />
          <View style={styles.divider} />
          <MenuItem icon="👁️" title="Biometric Authentication" subtitle="Use fingerprint or face" onPress={() => {}} />
          <View style={styles.switchRow}>
            <View style={styles.switchLabel}>
              <Text style={styles.switchTitle}>Enable Biometric</Text>
            </View>
            <Switch
              value={biometricAuth}
              onValueChange={setBiometricAuth}
              trackColor={{ false: Colors.border, true: Colors.primary }}
              thumbColor={Colors.text}
            />
          </View>
          <View style={styles.divider} />
          <MenuItem icon="🔑" title="Two-Factor Authentication" subtitle="Add extra security" onPress={() => {}} />
          <View style={styles.switchRow}>
            <View style={styles.switchLabel}>
              <Text style={styles.switchTitle}>Enable 2FA</Text>
            </View>
            <Switch
              value={twoFactor}
              onValueChange={setTwoFactor}
              trackColor={{ false: Colors.border, true: Colors.primary }}
              thumbColor={Colors.text}
            />
          </View>
        </Card>

        {/* Preferences Section */}
        <Text style={styles.sectionTitle}>Preferences</Text>
        <Card style={styles.sectionCard}>
          <MenuItem icon="🔔" title="Notifications" subtitle="Manage notification preferences" onPress={() => {}} />
          <View style={styles.switchRow}>
            <View style={styles.switchLabel}>
              <Text style={styles.switchTitle}>Push Notifications</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: Colors.border, true: Colors.primary }}
              thumbColor={Colors.text}
            />
          </View>
          <View style={styles.divider} />
          <MenuItem icon="🌐" title="Language" subtitle="English" onPress={() => {}} />
          <View style={styles.divider} />
          <MenuItem icon="💱" title="Currency" subtitle="USD" onPress={() => {}} />
        </Card>

        {/* KYC Section */}
        <Text style={styles.sectionTitle}>Verification</Text>
        <Card style={styles.sectionCard}>
          <MenuItem icon="✅" title="KYC Status" subtitle={user?.kycStatus === 'approved' ? 'Verified' : 'Pending'} onPress={() => {}} />
          <View style={styles.divider} />
          <MenuItem icon="📄" title="ID Verification" subtitle="Upload your ID documents" onPress={() => {}} />
          <View style={styles.divider} />
          <MenuItem icon="🏢" title="Business Verification" subtitle="NFT verification status" onPress={() => navigation.navigate('NFTVerification')} />
        </Card>

        {/* Support Section */}
        <Text style={styles.sectionTitle}>Support</Text>
        <Card style={styles.sectionCard}>
          <MenuItem icon="❓" title="Help Center" subtitle="FAQs and guides" onPress={() => {}} />
          <View style={styles.divider} />
          <MenuItem icon="💬" title="Contact Support" subtitle="Chat with our team" onPress={() => {}} />
          <View style={styles.divider} />
          <MenuItem icon="🐛" title="Report a Bug" subtitle="Help us improve" onPress={() => {}} />
        </Card>

        {/* Legal Section */}
        <Text style={styles.sectionTitle}>Legal</Text>
        <Card style={styles.sectionCard}>
          <MenuItem icon="📜" title="Terms of Service" onPress={() => {}} />
          <View style={styles.divider} />
          <MenuItem icon="🔒" title="Privacy Policy" onPress={() => {}} />
          <View style={styles.divider} />
          <MenuItem icon="📋" title="Licenses" onPress={() => {}} />
        </Card>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appVersion}>Connect Africa v1.0.0</Text>
          <Text style={styles.appBuild}>Build 2024.05.08</Text>
        </View>

        {/* Logout Button */}
        <Button
          title="Logout"
          onPress={handleLogout}
          variant="outline"
          size="lg"
          style={styles.logoutButton}
        />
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
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  profileAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  profileInitials: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.bold,
    color: Colors.text,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
  },
  profileEmail: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  profileWallet: {
    fontSize: FontSizes.xs,
    color: Colors.primary,
    fontFamily: 'monospace',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.semibold,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
    marginTop: Spacing.lg,
    textTransform: 'uppercase',
  },
  sectionCard: {
    marginBottom: Spacing.sm,
    padding: 0,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  menuIconText: {
    fontSize: 20,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.medium,
    color: Colors.text,
  },
  menuSubtitle: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  menuArrow: {
    fontSize: FontSizes.xl,
    color: Colors.textMuted,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginHorizontal: Spacing.md,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  switchLabel: {},
  switchTitle: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  appInfo: {
    alignItems: 'center',
    marginTop: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  appVersion: {
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.medium,
    color: Colors.text,
  },
  appBuild: {
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
    marginTop: 2,
  },
  logoutButton: {
    marginBottom: Spacing.xl,
  },
});