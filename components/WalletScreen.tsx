import { MaterialIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const TABS = ['Stablecoins', 'Utility', 'Memes 🔥'];

const ACTIONS = [
  { label: 'Add Fund', icon: 'add' },
  { label: 'Withdraw', icon: 'arrow-downward' },
  { label: 'Swap', icon: 'swap-horiz' },
  { label: 'Statement', icon: 'description' },
];

const ASSETS = [
  { symbol: 'CNGN', name: 'Compliant Naira', subtitle: '≈ $1,200', amount: '1,200.00' },
  { symbol: 'USDT', name: 'Tether USD', subtitle: '≈ $1,200', amount: '5,220.13' },
  { symbol: 'USDC', name: 'USD Coin', subtitle: '≈ $1,200', amount: '2,980.50' },
];

export default function WalletScreen() {
  const [showBalance, setShowBalance] = useState(false);
  const [activeTab, setActiveTab] = useState('Stablecoins');

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Wallets</Text>

        <View style={styles.balanceCard}>
          <View style={styles.balanceTopRow}>
            <View>
              <Text style={styles.portfolioLabel}>My Asset Portfolio</Text>
            </View>
            <TouchableOpacity onPress={() => setShowBalance((prev) => !prev)} style={styles.eyeButton}>
              <MaterialIcons name={showBalance ? 'visibility' : 'visibility-off'} size={22} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text style={styles.balanceAmount}>{showBalance ? '$12,480.22' : '********'}</Text>
        </View>

        <View style={styles.actionsRow}>
          {ACTIONS.map((item, index) => (
            <TouchableOpacity key={item.label} style={[styles.actionButton, index === 0 ? null : styles.actionButtonSpacing]}>
              <View style={styles.actionIcon}>
                <MaterialIcons name={item.icon as any} size={22} color="#2F4BFF" />
              </View>
              <Text style={styles.actionLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.tabsRow}>
          {TABS.map((tab) => {
            const active = tab === activeTab;
            return (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
                style={[styles.tabItem, active ? styles.tabItemActive : styles.tabItemInactive]}>
                <Text style={[styles.tabText, active ? styles.tabTextActive : styles.tabTextInactive]}>{tab}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.assetList}>
          {ASSETS.map((asset) => (
            <View key={asset.symbol} style={styles.assetRow}>
              <View style={styles.assetLeft}>
                <View style={styles.assetIcon}>
                  <Text style={styles.assetIconText}>{asset.symbol[0]}</Text>
                </View>
                <View>
                  <Text style={styles.assetSymbol}>{asset.symbol}</Text>
                  <Text style={styles.assetSubtitle}>{asset.name}</Text>
                </View>
              </View>
              <View style={styles.assetRight}>
                <Text style={styles.assetAmount}>{asset.amount}</Text>
                <Text style={styles.assetNote}>{asset.subtitle}</Text>
              </View>
              <MaterialIcons name="chevron-right" size={24} color="#A0A8C3" />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000',
  },
  scroll: {
    padding: 20,
    paddingBottom: 32,
  },
  title: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 24,
  },
  balanceCard: {
    backgroundColor: '#2F4BFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
  },
  balanceTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  portfolioLabel: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.3,
  },
  eyeButton: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.18)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  balanceAmount: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '800',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#111',
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
  },
  actionButtonSpacing: {
    marginLeft: 12,
  },
  actionIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#0D1A33',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionLabel: {
    color: '#fff',
    fontSize: 12,
    marginTop: 10,
    fontWeight: '700',
  },
  tabsRow: {
    flexDirection: 'row',
    backgroundColor: '#111',
    borderRadius: 18,
    padding: 6,
    marginBottom: 20,
  },
  tabItem: {
    flex: 1,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
  },
  tabItemActive: {
    backgroundColor: '#2F4BFF',
  },
  tabItemInactive: {
    backgroundColor: 'transparent',
  },
  tabText: {
    fontWeight: '700',
    fontSize: 12,
  },
  tabTextActive: {
    color: '#fff',
  },
  tabTextInactive: {
    color: '#A0A8C3',
  },
  assetList: {
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#000',
  },
  assetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1B233B',
  },
  assetLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  assetIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#0F1B3A',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  assetIconText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
  },
  assetSymbol: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
  },
  assetSubtitle: {
    color: '#A0A8C3',
    fontSize: 13,
    marginTop: 2,
  },
  assetRight: {
    alignItems: 'flex-end',
    marginRight: 10,
  },
  assetAmount: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  assetNote: {
    color: '#A0A8C3',
    fontSize: 12,
    marginTop: 2,
  },
});
