import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useApp } from '../context/AppContext';
import { Colors, Spacing, FontSizes, FontWeights, BorderRadius } from '../utils/theme';

// Screens
import { LoginScreen } from '../screens/Auth/LoginScreen';
import { RegisterScreen } from '../screens/Auth/RegisterScreen';
import { WalletScreen } from '../screens/Wallet/WalletScreen';
import { DataMarketplaceScreen } from '../screens/DataMarketplace/DataMarketplaceScreen';
import { MicrofinanceScreen } from '../screens/Microfinance/MicrofinanceScreen';
import { AIRewardsScreen } from '../screens/AIRewards/AIRewardsScreen';
import { NFTVerificationScreen } from '../screens/NFTVerification/NFTVerificationScreen';
import { RemittanceScreen } from '../screens/Remittance/RemittanceScreen';
import { SettingsScreen } from '../screens/Settings/SettingsScreen';
import { HomeScreen } from '../screens/Home/HomeScreen';

const AuthStack = createNativeStackNavigator();
const MainTab = createBottomTabNavigator();
const RootStack = createNativeStackNavigator();
const MoreStack = createNativeStackNavigator();

const AuthNavigator = () => (
  <AuthStack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Colors.background } }}>
    <AuthStack.Screen name="Login" component={LoginScreen} />
    <AuthStack.Screen name="Register" component={RegisterScreen} />
    <AuthStack.Screen name="ForgotPassword" component={() => (
      <View style={styles.centered}><Text style={styles.placeholderText}>Forgot Password</Text></View>
    )} />
    <AuthStack.Screen name="WalletConnect" component={() => (
      <View style={styles.centered}><Text style={styles.placeholderText}>Wallet Connect</Text></View>
    )} />
  </AuthStack.Navigator>
);

const MoreScreen = ({ navigation }: any) => (
  <View style={styles.moreContainer}>
    <Text style={styles.moreTitle}>More</Text>
    <View style={styles.moreGrid}>
      <TouchableOpacity style={styles.moreItem} onPress={() => navigation.navigate('AIRewards')}>
        <Text style={styles.moreEmoji}>🤖</Text>
        <Text style={styles.moreText}>AI Rewards</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.moreItem} onPress={() => navigation.navigate('NFTVerification')}>
        <Text style={styles.moreEmoji}>✓</Text>
        <Text style={styles.moreText}>Verify NFT</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.moreItem} onPress={() => navigation.navigate('Remittance')}>
        <Text style={styles.moreEmoji}>🌍</Text>
        <Text style={styles.moreText}>Send Money</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.moreItem} onPress={() => navigation.navigate('Settings')}>
        <Text style={styles.moreEmoji}>⚙️</Text>
        <Text style={styles.moreText}>Settings</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const MoreNavigator = () => (
  <MoreStack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Colors.background } }}>
    <MoreStack.Screen name="MoreHome" component={MoreScreen} />
    <MoreStack.Screen name="AIRewards" component={AIRewardsScreen} />
    <MoreStack.Screen name="NFTVerification" component={NFTVerificationScreen} />
    <MoreStack.Screen name="Remittance" component={RemittanceScreen} />
    <MoreStack.Screen name="Settings" component={SettingsScreen} />
  </MoreStack.Navigator>
);

const TabIcon = ({ name, focused }: { name: string; focused: boolean }) => {
  const icons: Record<string, string> = {
    Home: '🏠',
    Wallet: '👛',
    Data: '📱',
    Finance: '💰',
    More: '☰',
  };
  return (
    <View style={[styles.tabIcon, focused && styles.tabIconFocused]}>
      <Text style={styles.tabIconText}>{icons[name] || '📄'}</Text>
    </View>
  );
};

const MainNavigator = () => (
  <MainTab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarStyle: {
        backgroundColor: Colors.surface,
        borderTopColor: Colors.border,
        height: 65,
        paddingBottom: 10,
        paddingTop: 5,
      },
      tabBarActiveTintColor: Colors.primary,
      tabBarInactiveTintColor: Colors.textMuted,
      tabBarIcon: ({ focused }) => <TabIcon name={route.name} focused={focused} />,
      tabBarLabelStyle: {
        fontSize: 11,
        fontWeight: FontWeights.medium,
      },
    })}
  >
    <MainTab.Screen name="Home" component={HomeScreen} />
    <MainTab.Screen name="Wallet" component={WalletScreen} />
    <MainTab.Screen name="Data" component={DataMarketplaceScreen} />
    <MainTab.Screen name="Finance" component={MicrofinanceScreen} />
    <MainTab.Screen name="More" component={MoreNavigator} />
  </MainTab.Navigator>
);

export const AppNavigator = () => {
  const { isAuthenticated, isLoading } = useApp();

  if (isLoading) {
    return (
      <View style={styles.loading}>
        <Image 
          source={require('../../assets/logo_main.png')}
          style={styles.loadingLogo}
          resizeMode="contain"
        />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <RootStack.Screen name="Main" component={MainNavigator} />
        ) : (
          <RootStack.Screen name="Auth" component={AuthNavigator} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: Colors.text,
    fontSize: FontSizes.lg,
  },
  loading: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingLogo: {
    width: 100,
    height: 100,
  },
  loadingText: {
    color: Colors.primary,
    fontSize: FontSizes.xxl,
    fontWeight: FontWeights.bold,
  },
  tabIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabIconFocused: {
    backgroundColor: Colors.primary + '20',
  },
  tabIconText: {
    fontSize: 20,
  },
  moreContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: Spacing.lg,
  },
  moreTitle: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.bold,
    color: Colors.text,
    marginBottom: Spacing.lg,
  },
  moreGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  moreItem: {
    width: '48%',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  moreEmoji: {
    fontSize: 32,
    marginBottom: Spacing.sm,
  },
  moreText: {
    fontSize: FontSizes.sm,
    color: Colors.text,
    fontWeight: FontWeights.medium,
  },
});